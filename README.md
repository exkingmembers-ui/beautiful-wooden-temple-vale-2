# Beautiful Wooden Temple Vale - Store + Admin

## Sabse aasan: bina kuch install kiye dekhna
`OPEN-ME-demo.html` par double-click karein. Dukaan aur admin (password: demo123) dono
browser me khul jate hain. Isme jo badlav karenge wo sirf us browser me rehte hain.

## Asli server computer par chalana (Node.js chahiye: nodejs.org se LTS)
- Windows: `start-windows.bat` par double-click.
- Mac: `start-mac.command` par double-click.
- Ya terminal me:
      npm install
      ADMIN_PASSWORD=mera123 npm start          (Windows cmd: set ADMIN_PASSWORD=mera123 && npm start)
Dukaan: http://localhost:3000   |   Admin: http://localhost:3000/admin  (password: admin123 ya jo aapne rakha)

## Naye features
- Cart me poori details: naam, India/Other country, mobile (sahi number check), shehar, pincode, address.
- Sahi mobile number dalte hi lead admin ke "📞 Leads" tab me aa jati hai (CSV download bhi).
- Header ka 🔔 button: pavitra ghanti, bansuri aur halki dhun (browser me hi banti hai, koi audio file nahi).

- 6 sekunde baad offer wala popup: sirf mobile number se bhi lead admin me aa jati hai.
- Cards par "Abhi order karein" (seedha cart) aur "Cart me daalein" dono buttons.
- Videos: YouTube channel ke playlists judte hain; admin se kisi bhi short ka link jod sakte hain.

- Design: heritage maroon + gold (Exotic India jaisa), category strip, order-par-banta-hai badge.
- Product page par size / lakdi / finish chunne ke options (cart aur WhatsApp me jate hain).
- Balloon par "Touch me!": touch karne par popup me "...% tak ki chhoot", mobile number lead + WhatsApp redirect.
- Offer percent admin > Settings me badal sakte hain.

## Asli photos lagana
1. `public/photos/` folder me photo daalein, naam = product number (1.jpg, 2.jpg ...).
   Number kis product ka hai: `public/photos/PHOTOS.txt` me likha hai.
2. Ya admin panel me product edit karke photo upload karein.
Photo 900px chaudi aur 200KB se kam rakhein, website halki rahegi.

## Railway par deploy
1. Folder GitHub repo me daalein. 2. Railway > Deploy from GitHub repo.
3. Variables: ADMIN_PASSWORD = apna password, DATA_DIR = /data
4. Volume banayein, mount path /data. 5. Generate Domain. 6. https://<domain>/admin
