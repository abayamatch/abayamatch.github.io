# abayaMatch — standalone website

abayaMatch is an AI-assisted abaya marketplace demo (graduation project).
Customers upload a photo of an abaya and see similar abayas from registered
stores, then add them to the cart and check out on abayaMatch. There is also a
Store Dashboard and an Admin Dashboard, in English and Arabic (RTL).

This folder is the complete website. It is a **static frontend** (HTML, CSS and
JavaScript). It needs **no server code, no database, no build step and no
installation**, and it does not depend on Claude or Claude Artifacts.

---

## 1. What's in this folder

```
abayamatch-website/
├── index.html     The page that loads the site
├── styles.css     All styling (colors, fonts, layout, mobile/tablet rules)
├── data.js        Stores, abayas, brands, prices, sizes, colors, categories  ← edit this to change products
├── app.js         Customer site: Home, Explore, photo search, product pages, cart, checkout, sign in/up, account
├── portal.js      Store registration/login, Store Dashboard, Admin login and Admin Dashboard
├── i18n.js        Language engine: loads the text files, EN | عربي switch, prices (⃁) and dates
├── ar.json        All Arabic text (pages, buttons, messages, product and store names)
├── en.json        All English text
├── images/        All abaya photos and the Home page image
├── .nojekyll      Needed only for GitHub Pages (leave it in)
└── README.md      This file
```

The site loads its fonts (El Messiri and Tajawal for Arabic, Playfair Display
and Inter for English) from Google Fonts. Everything else is in this folder.

### Languages
- The site opens in **Arabic** by default. Visitors switch with **EN | عربي**
  in the header, and their choice is remembered in their browser.
- To open a specific language, add `?lang=en` or `?lang=ar` to the address.
- **All wording lives in `ar.json` and `en.json`.** To change a sentence,
  edit it in both files (keep the `{name}`-style placeholders as they are).
- Prices show the Saudi Riyal symbol (⃁): `350 ⃁` in Arabic, `⃁ 350` in English.
- Because the text is loaded from these files, open the site through a web
  address (see section 2), not by double-clicking `index.html`.

---

## 2. Try it on your computer

**Recommended (everything works, including full photo matching):**

1. Install Python if you don't have it (python.org). Mac already has it.
2. Open a terminal in this folder and run:
   ```
   python3 -m http.server 8000
   ```
   (on Windows: `python -m http.server 8000`)
3. Open http://localhost:8000 in your browser.

**Quick look:** you can also double-click `index.html`. Every page works, but
the browser blocks the image-texture part of photo matching for files opened
this way, so photo search then matches by color only. On a real website
address this limitation does not exist.

---

## 3. Put it online (choose one)

All of these are free for a site like this and give you your own public URL.

### Option A — Netlify Drop (easiest, no account setup needed to start)
1. Go to https://app.netlify.com/drop
2. Drag the **whole `abayamatch-website` folder** onto the page.
3. Netlify gives you a URL like `https://something.netlify.app`.
4. Create a free account to keep the site, and under
   *Site configuration → Change site name* set a name such as
   `abayamatch` → `https://abayamatch.netlify.app`.

### Option B — GitHub Pages
1. Create a GitHub account and a new **public** repository, e.g. `abayamatch`.
2. Upload all files from this folder (not the folder itself) to the repository,
   including `.nojekyll` and the `images` folder.
3. In the repository: *Settings → Pages → Build and deployment → Source:
   Deploy from a branch*, branch `main`, folder `/ (root)`, Save.
4. After a minute the site is at `https://YOUR-USERNAME.github.io/abayamatch/`.

### Option C — Vercel or Cloudflare Pages
Create a new project, upload/import this folder, and choose
**"Other" / no framework**, with **no build command** and the output folder
set to the root (`.`).

### Option D — Ordinary web hosting (cPanel, etc.)
Upload all files in this folder into `public_html` (or your site's root
folder) with the File Manager or FTP. Keep the `images` folder next to
`index.html`.

### Your own domain (optional)
Buy a domain (e.g. `abayamatch.com`) from any registrar and connect it in your
host's *Domains* settings (Netlify: *Domain management → Add a domain*). The
host shows the DNS records to add. HTTPS is set up automatically.

---

## 4. Updating the website later

After any change, upload the changed files again (Netlify: drag the folder
again under *Deploys*; GitHub: upload/commit the changed files; cPanel:
replace the files). Visitors see the change straight away, though they may need
to refresh, or press **Reset demo** in the footer to clear their old demo data.

### Add a new abaya
1. Resize the photo to about 900 px wide (JPG) and put it in `images/`,
   for example `images/noor-black.jpg`. Use lowercase names without spaces.
2. Open `data.js` and copy one existing product line, then change it:
   ```js
   { id: "noor-black", name: "Noor Black Abaya", brand: "Rawa (رواء)", store: "ward", price: 350,
     category: "Closed abayas", categories: ["Closed abayas", "Everyday"],
     colors: ["Black"], sizes: [50, 52, 54, 56], image: "images/noor-black.jpg",
     description: "A short description shown on the product page." },
   ```
   - `id`: unique, lowercase, no spaces (used in the product page address)
   - `brand`: optional, shown on cards and product pages (separate from the store)
   - `store`: one of the store ids at the top of `data.js` (`ward`, `sadeem`, `tala`, `ruba`)
   - `colors`: any of Black, Pink, Burgundy, Beige, Blue, Green, Purple, Gray, White
   - `category`: Open abayas, Closed abayas, Embroidered, Everyday or Occasion
   - `categories`: optional, list two or more to show the abaya under several
     categories (it still appears only once in each list)
   - `sizes`: the sizes that are available (48–60)
   - `stock`: optional, "In stock", "Low stock" or "Out of stock" (hidden from customers)
3. Watch the commas: every product line except the last ends with `},`.
4. Add its Arabic and English name and description under `"products"` in
   `ar.json` and `en.json`, using the same `id`:
   ```json
   "noor-black": { "name": "عباءة نور السوداء", "description": "وصف قصير يظهر في صفحة العباءة." },
   ```
   (If you skip this, the English text from `data.js` is shown in both languages.)

### Replace a photo
Put the new photo in `images/` with the **same file name**, or change the
`image:` value in `data.js`.

### Change a name, brand, price, size, color or category
Edit that product's line in `data.js`.

### Change the Home page image
Replace `images/home-hero.jpg` with a new photo of the same name.

### Remove an abaya
Delete its line from `data.js` (and its photo from `images/` if you like).

> Note: abayas added or edited inside the **Store Dashboard** are saved only
> in that browser (see section 6). To make a change permanent for everyone,
> put it in `data.js`.

---

## 5. Demo logins

| Role     | Email                  | Password  |
|----------|------------------------|-----------|
| Customer | demo@abayamatch.com    | demo1234  |
| Store    | store@abayamatch.com   | store1234 |
| Admin    | admin@abayamatch.com   | admin1234 |

Store login: `#/store-login` (or *For stores → Store login*).
Admin login: `#/admin`.
New customer and store accounts can also be created on the site.

---

## 6. What is demo-only

The site is fully clickable, but it has no backend. Everything a visitor does
is stored in **their own browser** (localStorage) and is not shared with other
visitors. *Reset demo* in the footer clears it.

| Feature | Now (demo) | Needed for a real marketplace |
|---|---|---|
| Customer, store and admin login | Checked in the browser, demo passwords in the code | Server-side accounts and secure authentication |
| Store registration and admin approval | Saved in one browser only | Database shared by all users |
| Abayas added in the Store Dashboard | Visible in that browser only | Database plus image storage |
| Cart and checkout | Works per visitor | Server-side orders and stock |
| Payment (mada, Visa/Mastercard, Apple Pay, STC Pay) | **Simulated, no money is charged** | A licensed payment gateway |
| Order confirmation email | Demo text, no email sent | Email service |
| Forgot password code | Simulated | Email/SMS verification |
| AI photo matching | Simulated in the browser (colors and image texture) | Visual-search AI model on a server |
| Admin reports and subscriptions | Calculated from demo data; prices are placeholders | Real billing and analytics |

---

## 7. Checks done before export

- All customer pages, Store Dashboard pages and Admin Dashboard pages open
  and work, with no script errors.
- All 19 photos (18 abayas + Home image) load; nothing is missing.
- Navigation, sign in, cart and checkout work.
- Every color filter and category filter shows the right abayas, each once.
- Photo search returns the uploaded abaya first.
- No horizontal scrolling or broken layouts at desktop (1366 px),
  tablet (834 px) and mobile (390 px).
- No Claude Artifact code or dependencies.
