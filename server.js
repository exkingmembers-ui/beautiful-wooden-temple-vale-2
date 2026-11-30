const express = require('express'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const core = require('./core');
const compression = require('compression');
const app = express();
app.set('trust proxy', 1);
app.use(compression());
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data');
const UP = path.join(DATA, 'uploads');
fs.mkdirSync(UP, { recursive: true });
const F = { products: path.join(DATA, 'products.json'), settings: path.join(DATA, 'settings.json'), requests: path.join(DATA, 'requests.json'), leads: path.join(DATA, 'leads.json') };
const PASS = process.env.ADMIN_PASSWORD || '';
const SECRET = process.env.SECRET || PASS;
if (!PASS) console.warn('WARNING: ADMIN_PASSWORD set nahi hai, admin login band rahega.');

const read = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const write = (f, o) => { const t = f + '.tmp'; fs.writeFileSync(t, JSON.stringify(o, null, 1)); fs.renameSync(t, f); };

const db = { products: read(F.products, null), settings: core.merge(read(F.settings, {})), requests: read(F.requests, []), leads: read(F.leads, []) };
if (!db.products) { db.products = require('./seed')(); }
function save() { write(F.products, db.products); write(F.settings, db.settings); write(F.requests, db.requests); write(F.leads, db.leads); }
save();

const sha = s => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));
const token = () => crypto.createHmac('sha256', SECRET).update('bwtv-admin').digest('hex');
const isAdmin = req => !!PASS && same((req.headers.authorization || '').replace('Bearer ', ''), token());

const hooks = {
  save,
  img(d) {
    const m = /^data:image\/(png|jpe?g|webp);base64,(.+)$/.exec(d || '');
    if (!m) return null;
    const buf = Buffer.from(m[2], 'base64');
    if (buf.length > 4 * 1024 * 1024) return null;
    const name = crypto.randomBytes(8).toString('hex') + '.' + (m[1] === 'jpeg' ? 'jpg' : m[1]);
    fs.writeFileSync(path.join(UP, name), buf);
    return '/uploads/' + name;
  }
};

// ---- photos: public/photos/<product id>.jpg|png|webp are picked up automatically ----
const PH = path.join(__dirname, 'public', 'photos');
let _ph = { t: 0, f: {} };
function photos() {
  const n = Date.now();
  if (n - _ph.t > 5000) { _ph.t = n; _ph.f = {}; try { fs.readdirSync(PH).forEach(f => { const m = /^(\d+)\.(jpe?g|png|webp)$/i.exec(f); if (m) _ph.f[+m[1]] = '/photos/' + f; }); } catch (e) {} }
  return _ph.f;
}
// ---- SEO page rendering ----
const TPL = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function page(req, prod) {
  const base = req.protocol + '://' + req.get('host'), st = db.settings, site = st.seo || {};
  const url = base + (prod ? '/p/' + prod.id : '/');
  const sd = core.siteSeo(st.shop);
  let title = site.title || sd.title, desc = site.desc || sd.desc, kw = site.keywords || sd.keywords, img = '', ld;
  if (prod) {
    const s = prod.seo || core.seoFor(prod, st.shop);
    title = s.t; desc = s.d; kw = s.k;
    const pi = prod.img || photos()[prod.id] || ''; if (/^\/(uploads|photos)\//.test(pi)) img = base + pi;
    ld = { '@context': 'https://schema.org', '@type': 'Product', name: prod.n, description: s.d, sku: String(prod.id), category: core.CATL[prod.c],
      ...(img ? { image: img } : {}), brand: { '@type': 'Brand', name: st.shop },
      offers: { '@type': 'Offer', url, priceCurrency: 'INR', price: String(prod.p), availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition' } };
  } else {
    ld = { '@context': 'https://schema.org', '@type': 'Store', name: st.shop, url, description: desc, areaServed: 'IN', address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' } };
  }
  const head = `<meta name="description" content="${esc(desc)}"><meta name="keywords" content="${esc(kw)}"><link rel="canonical" href="${url}">` +
    `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="${prod ? 'product' : 'website'}"><meta property="og:url" content="${url}">` +
    (img ? `<meta property="og:image" content="${img}">` : '') +
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` + (prod ? `<script>window.__PID=${prod.id}</script>` : '');
  return TPL.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(title) + '</title>').replace('</head>', head + '</head>');
}

app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(UP, { maxAge: '7d' }));
app.use('/photos', express.static(PH, { maxAge: '1d' }));
app.get('/', (req, res) => res.type('html').send(page(req, null)));
app.get('/p/:id', (req, res) => {
  const p = db.products.find(x => x.id === +req.params.id && !x.hidden);
  res.status(p ? 200 : 404).type('html').send(page(req, p || null));
});
app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${req.protocol}://${req.get('host')}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => {
  const b = req.protocol + '://' + req.get('host'), d = new Date().toISOString().slice(0, 10);
  const u = [`<url><loc>${b}/</loc><lastmod>${d}</lastmod><priority>1.0</priority></url>`]
    .concat(db.products.filter(x => !x.hidden).map(x => `<url><loc>${b}/p/${x.id}</loc><lastmod>${d}</lastmod><priority>${x.featured || x.trending ? '0.9' : '0.7'}</priority></url>`));
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u.join('')}</urlset>`);
});
app.use(express.static(path.join(__dirname, 'public'), { index: false }));
app.get('/admin', (q, r) => r.sendFile(path.join(__dirname, 'public', 'admin.html')));

app.post('/api/login', (req, res) => {
  if (PASS && same(req.body.password || '', PASS)) return res.json({ token: token() });
  setTimeout(() => res.status(401).json({ error: 'Password galat hai' }), 700);
});
const hits = new Map();
app.all('/api/*', (req, res) => {
  if (req.method === 'POST' && (req.path === '/api/custom-request' || req.path === '/api/lead')) {
    const key = req.ip + req.path, lim = req.path === '/api/lead' ? 60 : 10, now = Date.now(), a = (hits.get(key) || []).filter(t => now - t < 3600e3);
    if (a.length >= lim) return res.status(429).json({ error: 'Bahut zyada requests, thodi der baad try karein' });
    a.push(now); hits.set(key, a);
  }
  if (!PASS && req.path.startsWith('/api/admin')) return res.status(503).json({ error: 'ADMIN_PASSWORD set nahi hai' });
  const r = core.route(db, req.method, req.path, req.body, isAdmin(req), hooks);
  if (req.path === '/api/bootstrap' && r.s === 200) { const f = photos(); r.j.products = r.j.products.map(p => p.img || !f[p.id] ? p : Object.assign({}, p, { img: f[p.id] })); }
  res.status(r.s).json(r.j);
});
app.use((err, req, res, next) => res.status(400).json({ error: 'Galat data' }));

app.listen(process.env.PORT || 3000, () => console.log('Server chal raha hai, port ' + (process.env.PORT || 3000)));
