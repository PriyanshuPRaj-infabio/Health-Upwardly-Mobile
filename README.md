# Health Upwardly Mobile — Static Mirror

A fully self-contained static mirror of [healthupwardlymobile.net](https://healthupwardlymobile.net), packaged for zero-dependency deployment on **Vercel**, **GitHub Pages**, **Netlify**, or **Cloudflare Pages**.

## 🚀 Live Deployment

> Deploy to Vercel by connecting this repository and setting the output directory to `docs`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/Health-Upwardly-Mobile)

---

## 📁 Project Structure

```
Health-Upwardly-Mobile/
├── docs/                        # Static site root (all deployable files)
│   ├── index.html               # Homepage
│   ├── assets/
│   │   ├── css/                 # Locally hosted stylesheets
│   │   ├── js/                  # Locally hosted JS bundles
│   │   ├── fonts/               # Self-hosted web fonts
│   │   ├── images/              # Optimized images
│   │   ├── documents/           # PDFs and downloadable files
│   │   └── forms/               # GoHighLevel form iframes (local copies)
│   ├── contact-us/
│   ├── programs/
│   └── ... (all mirrored pages)
├── vercel.json                  # Vercel deployment configuration
└── .gitignore
```

---

## ⚙️ Deployment

### Vercel (Recommended)

1. Fork / push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects `vercel.json` — no extra configuration needed.
4. Click **Deploy**.

### GitHub Pages

1. Push to GitHub.
2. Go to **Settings → Pages**.
3. Set source branch to `main` and folder to `/docs`.
4. Save — your site will be live at `https://your-username.github.io/Health-Upwardly-Mobile/`.

### Netlify

1. Drag and drop the `docs/` folder at [app.netlify.com/drop](https://app.netlify.com/drop), **or**
2. Connect your GitHub repo and set **Publish directory** to `docs`.

### Cloudflare Pages

1. Connect the GitHub repo in Cloudflare Pages.
2. Set **Build output directory** to `docs`.
3. Leave the build command empty (no build step needed).

---

## 🏗️ Architecture

- **Static HTML** — Each page is a pre-rendered `.html` file served directly by the CDN.
- **Localised Assets** — All CSS, JS, fonts, and images are downloaded and served from `/assets/` — no external CDN dependencies.
- **Forms** — GoHighLevel forms are embedded as local `<iframe>` files in `/assets/forms/`. Form submissions route through the original GHL backend.
- **No Build Step** — The site is ready to deploy as-is; no npm install or bundler required.

---

## 📋 Pages Included

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/contact-us` | Contact & inquiry form |
| `/programs` | Treatment programs overview |
| `/addiction` | Addiction services |
| `/mental-health` | Mental health services |
| `/individual-counselling-psychotherapy` | Individual therapy |
| `/group-therapy-program` | Group therapy |
| `/intensive-outpatient-program-iop` | IOP program |
| `/comprehensive-assessment` | Assessment services |
| `/our-team-members` | Team directory |
| + 60 more pages | All mirrored from original site |

---

## 🔒 Notes

- **Form submissions** are forwarded to the original GoHighLevel backend. Internet access is required for form submissions to succeed.
- All **tracker scripts** (Google Analytics, Facebook Pixel, etc.) have been stripped from the static mirror.
- Social share icons reference `stcdn.leadconnectorhq.com` for SVG icons — these are cosmetic only and do not affect core functionality.
