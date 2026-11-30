// Shared logic: used by the Node server AND the in-browser demo.
(function (root) {
var CATS = ['mandir','pooja','decor','kitchen','gifts','custom'];
var CATL = {mandir:'Wooden Mandir',pooja:'Pooja Items',decor:'Home Decor',kitchen:'Kitchen & Serving',gifts:'Gifts & Toys',custom:'Custom Made to Order'};
var KW = {mandir:['wooden temple','lakdi ka mandir','home mandir','wooden mandir for home','pooja ghar'],pooja:['pooja items','pooja samagri','wooden pooja stand','puja accessories'],decor:['wooden home decor','handicraft decor','wooden wall decor'],kitchen:['wooden kitchen items','wooden serving','kitchen organizer wood'],gifts:['wooden gifts','handcrafted gift','festival gift hamper'],custom:['custom mandir','made to order wooden temple','customized wooden mandir','personalised wooden gift']};
var LNK = /^(#[a-z0-9-]*|https:\/\/[^\s'"()<>]+)$/;

function defaults() { return {
  shop: 'Beautiful Wooden Temple Vale', wa: '919999999999', offerPct: 10,
  offers: ['🎁 Pehle order par 10% chhoot', '🛕 Mandir par special offer', '💬 WhatsApp par offer paayein'],
  home: {
    hero: {title:'Aapke ghar ke liye, order par bane lakdi ke mandir', sub:'Aapke naap, pasand aur budget ke hisaab se: sheesham, teak, aam aur neem ki lakdi me haath se banaye jate hain.', b1:'Mandir ke design dekhein', b2:'✨ Apna mandir banwayein'},
    blocks: [
      {id:'b-trending', type:'trending', on:true, title:'🔥 Trending abhi'},
      {id:'b-custom', type:'custom', on:true, title:'✨ Apna mandir, apni pasand se'},
      {id:'b-featured', type:'featured', on:true, title:'⭐ Khaas products'},
      {id:'b-video', type:'video', on:true, title:'🎬 Hamare videos'},
      {id:'b-blog', type:'blog', on:true, title:'📰 Hamare articles'}
    ]
  },
  gallery: [],
  videos: [
    {t:'🔥 Sabse popular videos', u:'https://www.youtube.com/playlist?list=UULPRvUKq1EMCMkGHrI8jd-dwQ'},
    {t:'🎬 Latest Shorts', u:'https://www.youtube.com/playlist?list=UUSHRvUKq1EMCMkGHrI8jd-dwQ'}
  ],
  yt: 'https://www.youtube.com/@WoodenArtOMVJS',
  blog: [
    {id:1, on:true, at:Date.now()-86400000*14, t:'Ghar ke liye sahi mandir ka size kaise chunein?', d:'Jagah, deewar aur parivar ke hisaab se mandir ka size chunne ke aasan tareeke.', img:'', x:'Mandir kharidne se pehle sabse zaroori kaam hai jagah naapna. Jis shelf, kone ya deewar par mandir rakhna hai, uski chaudai, gehrai aur oonchai naap lein.\n\nChhoti jagah ya shelf ke liye 12 inch ka mandir theek rehta hai. Aam ghar ke liye 18 se 24 inch ka size zyadatar kaam aata hai. Bade pooja kone ya bade parivar ke liye 30 se 36 inch ka mandir achha lagta hai.\n\nMandir ke aage diya aur samagri rakhne ki jagah bhi chhodein, aur upar thodi khuli jagah rakhein taaki dhuan ya garmi lakdi tak na pahunche. Agar aapko apne naap ka mandir chahiye, to hum order par bhi banate hain.'},
    {id:2, on:true, at:Date.now()-86400000*11, t:'Sheesham ya Teak: mandir ke liye kaun si lakdi behtar?', d:'Dono lakdiyon ki khaasiyat aur kis jagah kaunsi achhi rehti hai.', img:'', x:'Sheesham ek mazboot aur bhaari lakdi hai, jiska rang gehra aur dana saaf dikhta hai. Ye rozmarra ke istemaal me achhi tikti hai.\n\nTeak me prakritik tel hota hai, isliye ye nami aur mausam ke badlav ko achhe se jhelti hai. Iska rang halka sunehra hota hai aur samay ke saath aur gehra hota jata hai.\n\nAgar aapke ghar me nami zyada rehti hai to teak ek achha vikalp ho sakta hai. Aam sukhe kamre me dono lakdiyan achha kaam karti hain. Faisla aapke pasand ke rang aur budget par bhi nirbhar karta hai.'},
    {id:3, on:true, at:Date.now()-86400000*8, t:'Lakdi ke mandir ki dekhbhal kaise karein?', d:'Mandir ko saalon tak naya jaisa rakhne ke chhote aur aasan tips.', img:'', x:'Mandir ki safai ke liye naram sukhe kapde ka istemaal karein. Zyada paani ya geele kapde se bachein, kyunki nami lakdi ko nuksaan pahuncha sakti hai.\n\nNakkashi wali jagah par dhool jam jaye to naram brush se halke haath se saaf karein. Mandir ko seedhi tez dhoop aur bahut garmi se door rakhein.\n\nDiya ya agarbatti lakdi ke bahut paas na rakhein, aur jalte hue diye ko kabhi akela na chhodein. Saal me ek baar halki polish ya tel lagane se lakdi ki chamak bani rehti hai.'},
    {id:4, on:true, at:Date.now()-86400000*6, t:'Ghar me mandir kahan rakhein? Maanyata aur aasan tips', d:'Disha ki parampara aur rozmarra ki suvidha, dono ka dhyan kaise rakhein.', img:'', x:'Parampara aur vastu ki maanyata ke anusaar mandir ke liye ghar ka uttar-purv (ishan) kona shubh mana jata hai, aur pooja karte samay mukh poorv ya uttar ki taraf rakhna achha mana jata hai. Ye maanyatayein hain, aur har ghar ki jagah alag hoti hai, isliye pehle apni suvidha dekhein.\n\nVyavaharik baatein: mandir ko bathroom ki deewar se ya geeli jagah se door rakhein, kyunki nami lakdi ko kharab kar sakti hai. Mandir ko zameen se thoda oopar rakhein, aur aas-paas saaf, roshni wali aur hawa aati jagah chunein.\n\nAgar jagah kam hai to deewar par lagne wala mandir (wall mounted) ek achha vikalp hai. Hum aapke naap ka mandir order par bhi banate hain.'},
    {id:5, on:true, at:Date.now()-86400000*4, t:'Custom mandir kaise banwayein? 5 aasan steps', d:'Apni photo ya idea se apna khud ka mandir banwane ka poora process.', img:'', x:'Step 1: Apni pasand ki photo ya idea hume bhejein. Website ke Custom page par photo upload kar sakte hain.\n\nStep 2: Apni jagah ka naap batayein, jaise chaudai, gehrai aur oonchai. Lakdi (sheesham, teak, aam ya neem) bhi chunein.\n\nStep 3: Hum design aur price aapko dikhate hain. Kaam shuru karne se pehle aapki approval zaroori hai.\n\nStep 4: Approval ke baad mandir banana shuru hota hai. Order par bane mandir par refund ya replacement nahi hota, ye hum pehle hi bata dete hain. Hamari galti se koi kami ho to hum free theek karte hain.\n\nStep 5: Taiyar hone par mandir aapke ghar tak bheja jata hai.'},
    {id:6, on:true, at:Date.now()-86400000*2, t:'Tyohaar par mandir kaise sajayein? Diya ki suraksha ke saath', d:'Diwali jaise tyohaaron par mandir ko sundar aur surakshit tareeke se sajane ke tips.', img:'', x:'Sajane se pehle mandir ko naram sukhe kapde se saaf karein. Taaza phoolon ki mala, rangoli aur chhoti LED lights se mandir sundar dikhta hai.\n\nLakdi ke mandir me asli diya ya agarbatti lagate samay dhyan rakhein: diya lakdi se kaafi door rakhein, kisi thali ya patthar ke upar rakhein, aur jalte diye ko akela na chhodein. Roshni ke liye LED diye bhi achha vikalp hain.\n\nPooja ke baad diya aur agarbatti bujha dein aur raakh saaf kar dein, taaki lakdi par daag na pade.'}
  ],
  terms: [
    {h:'Transparency', t:'Order se pehle hum product ki sahi jaankari, size aur photo dikhate hain. Jin products par refund ya replacement nahi milta, unpar product page par ‘No refund / replacement’ ka nishaan hota hai.'},
    {h:'No refund / replacement wale products', t:'Jo products order par aapki pasand se bante hain (custom) aur jin par ye nishaan hai, unpar refund ya replacement nahi hota. Ye baat hum order confirm karne se pehle aapko bata dete hain.'},
    {h:'Hamari galti ho to', t:'Agar product hamari galti se kharab, galat ya tootkar aaye (jaise galat size, banawat ki kharabi ya packing me toot-phoot), to hum use free me sahi karenge: repair, dobara kaam ya zarurat par replacement. Delivery ke 48 ghante ke andar photo/video bhejein.'},
    {h:'Customer ki wajah se ho to', t:'Agar nuksaan customer ki wajah se ho (jaise galat istemaal, paani ya aag se kharabi, khud badlav, ya order ke baad design ya size badalna), to repair ya naye kaam ka jo bhi charge lagega wo customer ko dena hoga. Charge hum pehle hi bata denge.'},
    {h:'Support team', t:'Hamari support team WhatsApp par aapki madad karti hai. Koi bhi dikkat ho to order ki jaankari ke saath sampark karein.'},
    {h:'Custom orders ka process', t:'Custom order me kaam shuru karne se pehle hum design aur price aapko dikhate hain. Aapki approval ke baad hi kaam shuru hota hai.'}
  ],
  seo: {title:'', desc:'', keywords:''}
}; }
function merge(saved) { var d = defaults(); Object.keys(saved || {}).forEach(function (k) { d[k] = saved[k]; });
  var df = defaults().home.blocks; ['video', 'blog'].forEach(function (t) { if (!d.home.blocks.some(function (b) { return b.type === t; })) d.home.blocks.push(df.filter(function (b) { return b.type === t; })[0]); }); return d; }

function clip(s, n) { return String(s == null ? '' : s).replace(/[<>]/g, '').trim().slice(0, n); }
function imgOk(u, data) {
  return !u || /^(\/uploads\/[\w.-]+|https:\/\/[^\s'"()<>]+)$/.test(u) || (data && /^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+\/=]+$/.test(u));
}
function seoFor(x, shop) {
  var cl = CATL[x.c] || 'Wooden Products';
  var t = x.n + ' | ' + cl + ' | ' + shop; if (t.length > 65) t = x.n + ' | ' + shop; if (t.length > 65) t = x.n.slice(0, 62);
  var d = 'Buy ' + x.n + ' online in India for ₹' + x.p + (x.from ? ' onwards' : '') + '. Handcrafted wooden ' + cl.toLowerCase() + ', hand polished. ' + (x.madeToOrder ? 'Made to order. ' : '') + 'Delivery across India. Order easily on WhatsApp.';
  if (d.length > 158) d = d.slice(0, 155) + '…';
  var k = [x.n.toLowerCase()].concat(KW[x.c] || [], ['buy online india', 'sheesham wood', 'handmade wooden']).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ');
  return {t: t, d: d, k: k};
}
function siteSeo(shop) { return {
  title: 'Wooden Mandir & Pooja Items Online India | ' + shop,
  desc: 'Buy handcrafted wooden mandir, temples, pooja items, home decor and gifts online. Custom mandir made to order from your photo. Delivery across India, order on WhatsApp.',
  keywords: 'wooden mandir, wooden temple, lakdi ka mandir, home mandir, pooja items, custom mandir, buy mandir online india'
}; }
function cleanProduct(b, data) {
  var n = clip(b.n, 120), p = Math.round(Number(b.p)), img = String(b.img || '').trim();
  if (!n) return 'Naam zaroori hai';
  if (!(p > 0)) return 'Price sahi daalein';
  if (CATS.indexOf(b.c) < 0) return 'Category galat hai';
  if (!imgOk(img, data)) return 'Image link galat hai';
  var o = {n: n, p: p, d: clip(b.d, 300), c: b.c, img: img, hidden: !!b.hidden, trending: !!b.trending, featured: !!b.featured, noReturn: !!b.noReturn, madeToOrder: !!b.madeToOrder, from: !!b.from};
  if (Array.isArray(b.cmp)) o.cmp = b.cmp.slice(0, 5).map(function (q) { return {s: clip(q.s, 30), p: Math.round(Number(q.p)), u: /^https:\/\/[^\s'"()<>]+$/.test(q.u || '') ? q.u : ''}; }).filter(function (q) { return q.s && q.p > 0; });
  if (b.seo && typeof b.seo === 'object') o.seo = {t: clip(b.seo.t, 70), d: clip(b.seo.d, 170), k: clip(b.seo.k, 220)};
  return o;
}
function sameDigits(d) { return /^(\d)\1+$/.test(d); }
// country: 'IN' or 'OT'; returns digits with country code, or null if invalid
function phoneOK(country, cc, num) {
  var d = String(num || '').replace(/\D/g, '');
  if (country === 'IN') {
    if (d.length === 12 && d.slice(0, 2) === '91') d = d.slice(2); else if (d.length === 11 && d[0] === '0') d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) && !sameDigits(d) ? '91' + d : null;
  }
  cc = String(cc || '').replace(/\D/g, '');
  return cc.length >= 1 && cc.length <= 3 && d.length >= 6 && d.length <= 12 && !sameDigits(d) ? cc + d : null;
}
function pub(s) { return {shop: s.shop, wa: s.wa, offers: s.offers, home: s.home, gallery: s.gallery, terms: s.terms, seo: s.seo, videos: s.videos, blog: s.blog, yt: s.yt, offerPct: s.offerPct}; }
function nextId(a) { return a.reduce(function (m, p) { return Math.max(m, p.id); }, 0) + 1; }

// route(db, method, path, body, isAdmin, hooks) -> {s: status, j: json}
function route(db, m, p, b, admin, hk) {
  b = b || {};
  db.leads = db.leads || [];
  var ok = function (j) { return {s: 200, j: j}; }, er = function (s, e) { return {s: s, j: {error: e}}; }, mm;
  var data = !!hk.data;
  if (m === 'GET' && p === '/api/bootstrap') return ok({products: db.products.filter(function (x) { return !x.hidden; }), cfg: pub(db.settings)});
  if (m === 'POST' && p === '/api/custom-request') {
    var name = clip(b.name, 60), ph = String(b.phone || '').replace(/[^\d+]/g, '');
    if (name.length < 2) return er(400, 'Naam daalein');
    if (ph.replace(/\D/g, '').length < 8) return er(400, 'Sahi phone number daalein');
    var url = '';
    if (b.image) {
      if (!/^data:image\/(png|jpe?g|webp);base64,/.test(b.image) || b.image.length > 6e6) return er(400, 'Photo galat ya bahut badi hai');
      url = hk.img(b.image); if (!url) return er(400, 'Photo save nahi hui');
    }
    var r = {id: nextId(db.requests), name: name, phone: ph, size: clip(b.size, 40), wood: clip(b.wood, 30), note: clip(b.note, 600), pid: +b.pid || 0, img: url, status: 'new', at: Date.now()};
    db.requests.unshift(r); hk.save(); return ok({id: r.id});
  }
  if (m === 'POST' && p === '/api/lead') {
    var lp = phoneOK(b.country, b.cc, b.phone); if (!lp) return er(400, 'Sahi mobile number daalein');
    var its = (Array.isArray(b.items) ? b.items : []).slice(0, 40).map(function (i) {
      var x = db.products.filter(function (y) { return y.id === +i.id; })[0];
      return x ? {id: x.id, n: x.n, p: x.p, q: Math.max(1, Math.min(99, +i.q || 1)), o: clip(i.o, 160)} : null; }).filter(Boolean);
    var tot = its.reduce(function (s, i) { return s + i.p * i.q; }, 0);
    var L = db.leads.filter(function (l) { return l.phone === lp && ((+b.id && l.id === +b.id) || l.status !== 'done'); })[0], now = Date.now();
    if (!L) { L = {id: nextId(db.leads), at: now, status: 'new', stage: 'cart', phone: lp, src: clip(b.src, 12) || 'cart'}; db.leads.unshift(L); }
    L.name = clip(b.name, 60) || L.name || ''; L.country = b.country === 'IN' ? 'IN' : 'OT'; L.city = clip(b.city, 60) || L.city || '';
    L.pin = clip(b.pin, 12) || L.pin || ''; L.address = clip(b.address, 300) || L.address || '';
    if (its.length) { L.items = its; L.total = tot; } else { L.items = L.items || []; L.total = L.total || 0; }
    if (b.stage === 'ordered') L.stage = 'ordered';
    L.upd = now; hk.save(); return ok({id: L.id});
  }
  if (!admin) return er(401, 'Pehle login karein');
  if (m === 'GET' && p === '/api/admin/data') return ok({products: db.products, cfg: db.settings, requests: db.requests, leads: db.leads});
  if (m === 'POST' && p === '/api/products') {
    var c = cleanProduct(b, data); if (typeof c === 'string') return er(400, c);
    c.id = nextId(db.products); db.products.push(c); hk.save(); return ok(c);
  }
  if ((mm = /^\/api\/products\/(\d+)$/.exec(p))) {
    var i = db.products.findIndex(function (x) { return x.id === +mm[1]; });
    if (i < 0) return er(404, 'Product nahi mila');
    if (m === 'DELETE') { db.products.splice(i, 1); hk.save(); return ok({ok: true}); }
    if (m === 'PUT') {
      var u = cleanProduct(b, data); if (typeof u === 'string') return er(400, u);
      if (!u.seo && db.products[i].seo) u.seo = db.products[i].seo;
      if (!u.cmp && db.products[i].cmp) u.cmp = db.products[i].cmp;
      u.id = db.products[i].id; db.products[i] = u; hk.save(); return ok(u);
    }
  }
  if (m === 'PUT' && p === '/api/settings') {
    var s = db.settings;
    if (b.shop != null) s.shop = clip(b.shop, 60) || s.shop;
    if (b.wa != null) {
      var w = String(b.wa).replace(/\D/g, ''); if (w.length === 10) w = '91' + w;
      if (w.length < 11 || w.length > 15) return er(400, 'WhatsApp number sahi daalein');
      s.wa = w;
    }
    if (Array.isArray(b.offers)) s.offers = b.offers.map(function (o) { return clip(o, 70); }).filter(Boolean).slice(0, 6);
    if (b.home) {
      var h = b.home, hr = h.hero || {};
      s.home = {
        hero: {title: clip(hr.title, 160), sub: clip(hr.sub, 200), b1: clip(hr.b1, 40), b2: clip(hr.b2, 40)},
        blocks: (Array.isArray(h.blocks) ? h.blocks : []).slice(0, 20).filter(function (x) { return ['trending', 'featured', 'custom', 'banner', 'text', 'video', 'blog'].indexOf(x.type) > -1; }).map(function (x, k) {
          return {id: clip(x.id, 40) || 'b-' + k, type: x.type, on: !!x.on, title: clip(x.title, 80), text: clip(x.text, 400),
            img: imgOk(x.img, data) ? String(x.img || '') : '', btn: clip(x.btn, 40), link: LNK.test(x.link || '') ? x.link : ''};
        })
      };
    }
    if (Array.isArray(b.gallery)) s.gallery = b.gallery.slice(0, 12).filter(function (g) { return g && g.img && imgOk(g.img, data); }).map(function (g) { return {img: g.img, cap: clip(g.cap, 60)}; });
    if (Array.isArray(b.videos)) s.videos = b.videos.slice(0, 12).map(function (v) { return {t: clip(v.t, 80), u: /^https:\/\/[^\s'"<>]+$/.test(v.u || '') ? String(v.u).slice(0, 300) : ''}; }).filter(function (v) { return v.u; });
    if (Array.isArray(b.blog)) { var used = {}, mx = b.blog.reduce(function (m, x) { return Math.max(m, +x.id || 0); }, 0);
      s.blog = b.blog.slice(0, 30).map(function (x) { var id = +x.id > 0 && !used[+x.id] ? +x.id : ++mx; used[id] = 1;
        return {id: id, t: clip(x.t, 120), d: clip(x.d, 220), x: String(x.x || '').replace(/[<>]/g, '').trim().slice(0, 8000), img: imgOk(x.img, data) ? String(x.img || '') : '', at: +x.at || Date.now(), on: !!x.on}; }).filter(function (x) { return x.t; }); }
    if (Array.isArray(b.terms)) s.terms = b.terms.slice(0, 15).map(function (t) { return {h: clip(t.h, 80), t: clip(t.t, 800)}; }).filter(function (t) { return t.h && t.t; });
    if (b.offerPct != null) { var op = Math.round(+b.offerPct); if (op >= 1 && op <= 90) s.offerPct = op; }
    if (typeof b.yt === 'string') s.yt = /^https:\/\/[^\s'"<>]+$/.test(b.yt) ? b.yt.slice(0, 200) : '';
    if (b.seo) s.seo = {title: clip(b.seo.title, 70), desc: clip(b.seo.desc, 170), keywords: clip(b.seo.keywords, 260)};
    hk.save(); return ok(s);
  }
  if (m === 'POST' && p === '/api/upload') {
    var f = (b.data && /^data:image\/(png|jpe?g|webp);base64,/.test(b.data)) ? hk.img(b.data) : null;
    return f ? ok({url: f}) : er(400, 'Sirf png/jpg/webp image (4MB tak)');
  }
  if (m === 'POST' && p === '/api/seo/auto') {
    var only = b.scope === 'featured', n = 0, shop = db.settings.shop;
    db.products.forEach(function (x) { if (!only || x.featured || x.trending) { x.seo = seoFor(x, shop); n++; } });
    if (!only || !db.settings.seo.title) { var ss = siteSeo(shop); db.settings.seo = {title: ss.title, desc: ss.desc, keywords: ss.keywords}; }
    hk.save(); return ok({n: n, site: db.settings.seo});
  }
  if ((mm = /^\/api\/requests\/(\d+)$/.exec(p))) {
    var j = db.requests.findIndex(function (x) { return x.id === +mm[1]; });
    if (j < 0) return er(404, 'Request nahi mili');
    if (m === 'DELETE') { db.requests.splice(j, 1); hk.save(); return ok({ok: true}); }
    if (m === 'PUT') { if (['new', 'contacted', 'done'].indexOf(b.status) > -1) db.requests[j].status = b.status; hk.save(); return ok(db.requests[j]); }
  }
  if ((mm = /^\/api\/leads\/(\d+)$/.exec(p))) {
    var q = db.leads.findIndex(function (x) { return x.id === +mm[1]; });
    if (q < 0) return er(404, 'Lead nahi mili');
    if (m === 'DELETE') { db.leads.splice(q, 1); hk.save(); return ok({ok: true}); }
    if (m === 'PUT') { if (['new', 'contacted', 'done'].indexOf(b.status) > -1) db.leads[q].status = b.status; hk.save(); return ok(db.leads[q]); }
  }
  return er(404, 'Not found');
}
var API = {phoneOK: phoneOK, route: route, defaults: defaults, merge: merge, seoFor: seoFor, siteSeo: siteSeo, CATS: CATS, CATL: CATL};
root.BWTV = API;
if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
