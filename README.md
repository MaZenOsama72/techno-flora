# Techno Flora — Smart Flower Marketing Website

Official bilingual (English / Arabic RTL) marketing website for **Smart Flower**, a nature-inspired dual-axis solar tracking system by **Techno Flora** (Egypt).

## Tech Stack

- **Framework:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS + CSS theme tokens (light and dark mode, no flash on load)
- **Icons:** Lucide React
- **Animations:** Framer Motion (reveals and micro-interactions), Lenis (smooth scroll), GSAP + ScrollTrigger (flower-petal opening sequence)
- **Internationalization:** `i18next` + `react-i18next` (EN/AR with full RTL support)
- **UI Modules:** `react-countup`, Swiper (testimonials)
- **Form Delivery:** Web3Forms (`https://api.web3forms.com/submit`)

## Site Sections

Hero, About, How It Works, Features, Specifications, Applications, Comparison, Performance, Team, Distribution, Testimonials, Contact.

## Project Structure

```
src/
├── components/
│   ├── layout/     Navbar, Footer, LanguageSwitcher, ThemeToggle
│   ├── sections/   one component per page section
│   └── ui/         reusable pieces (Button, Card, AnimatedCounter, ...)
├── locales/        en.json, ar.json (all visible text)
├── config/         site.ts (contact data), images.ts (image paths), locations.ts
├── hooks/          useLanguage, useTheme, useScrollReveal
└── lib/            i18n.ts, validation.ts
public/
└── images/         product and team photos
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables.** Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   On Windows (Command Prompt) use:
   ```bash
   copy .env.example .env
   ```
   Then open `.env` and set your Web3Forms access key:
   ```env
   VITE_WEB3FORMS_KEY=your_actual_web3forms_key
   ```
   > **How to get a free Web3Forms key:** visit [web3forms.com](https://web3forms.com/), enter `Eng.a7medhany@gmail.com`, and copy the access key sent to your inbox.
   >
   > The `.env` file is ignored by Git. Never commit your key.

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

4. **Create a production build:**
   ```bash
   npm run build
   ```
   Output is generated in `dist/`. Preview locally with:
   ```bash
   npm run preview
   ```

> Always run `npm run build` locally before pushing. The build runs TypeScript checks (`tsc -b`), so any unused or missing import will fail the deployment.

---

## Deploying to Vercel (Free Hosting)

1. Push this repository to **GitHub**.
2. Sign in to [vercel.com](https://vercel.com) with your GitHub account.
3. Click **Add New → Project** and import the `techno-flora` repository.
4. Confirm build settings (detected from `vercel.json`):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Open **Environment Variables** and add:
   - `VITE_WEB3FORMS_KEY` = your Web3Forms access key
   - `VITE_SITE_URL` = your deployed URL (for example `https://your-project.vercel.app`)
6. Click **Deploy**.

Every `git push` to the `main` branch redeploys the site automatically.

> If you add or change an environment variable after the first deploy, open **Deployments → ⋯ → Redeploy** so the new value is applied.

### Connecting the Web3Forms Domain
In your Web3Forms dashboard, edit the form and replace `localhost` with your live site address, so submissions from the deployed site are accepted.

### Connecting a Custom Domain
- Vercel hosting, SSL certificates, and deployments are free on the Hobby plan.
- Registering a custom domain (for example `technoflora.com` or a `.eg` domain) through a registrar is the **only paid part**.
- After purchase, go to **Vercel Project → Settings → Domains**, add the domain, and update the DNS records at your registrar as Vercel shows.
- Then update the canonical and Open Graph URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

---

## Updating Content and Images

### 1. Text and translations
All visible English and Arabic text lives in:
- `src/locales/en.json`
- `src/locales/ar.json`

Keep the key structure identical in both files.

### 2. Contact info (phone, WhatsApp, email, TikTok)
Edit `src/config/site.ts`. It is the single source of truth for:
- `email`
- `phoneDisplay` and `phoneHref`
- `whatsappNumber` and the prefilled WhatsApp message helper `getWhatsAppUrl()`
- `tiktokUrl` and `tiktokHandle`

### 3. Replacing images
1. Place the new photo inside `public/images/` (for example `hero-open.jpg`, `side-view.jpg`, `team.jpg`).
2. Update the matching entry in `src/config/images.ts` with the new `src`, `width`, and `height`.
3. The team photo is set in `PRODUCT_IMAGES.teamPhoto.src`.

Do not hardcode image paths inside components. Always go through `src/config/images.ts`.

### 4. Distribution locations
Edit `src/config/locations.ts`. Entries are labeled "Location to be announced" until real addresses are added.

---

## Troubleshooting

- **Vercel build fails with a TypeScript error:** run `npm run build` locally and fix the same error. A common cause is a leftover component importing something that was removed from `src/config/images.ts`.
- **Contact form does not send:** check that `VITE_WEB3FORMS_KEY` is set (in `.env` locally, in Vercel settings online), then restart `npm run dev` or redeploy.
- **Images not showing after deploy:** file names are case-sensitive on Vercel. Make sure the name in `images.ts` matches the file in `public/images/` exactly.

---

&copy; Techno Flora. All rights reserved.
