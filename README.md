# Techno Flora — Smart Flower Marketing Website

Official bilingual (English / Arabic RTL) marketing website for **Smart Flower**, a nature-inspired dual-axis solar tracking system by **Techno Flora** (Egypt).

## Tech Stack

- **Framework:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS + CSS theme tokens (light & dark mode with zero-flash load)
- **Icons:** Lucide React
- **Animations:** Framer Motion (reveals & micro-interactions), Lenis (smooth scroll), GSAP + ScrollTrigger (flower-petal opening sequence)
- **Internationalization:** `i18next` + `react-i18next` (EN/AR with full RTL support)
- **UI Modules:** `react-countup`, `yet-another-react-lightbox`, `swiper`
- **Form Delivery:** Web3Forms (`https://api.web3forms.com/submit`)

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and set your Web3Forms public access key:
   ```env
   VITE_WEB3FORMS_KEY=your_actual_web3forms_key
   ```
   > **How to get a free Web3Forms key:**
   > Visit [https://web3forms.com/](https://web3forms.com/), enter `Eng.a7medhany@gmail.com`, and copy the access key sent to your inbox.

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

---

## Deploying to Vercel (Free Hosting)

1. Push this repository to **GitHub** (create a new repo, `git add .`, `git commit -m "Initial commit"`, `git push`).
2. Sign in to [https://vercel.com](https://vercel.com) with your GitHub account.
3. Click **Add New → Project** and import your `techno-flora` repository.
4. Confirm build settings (auto-detected from `vercel.json`):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Open **Environment Variables** and add:
   - `VITE_WEB3FORMS_KEY` = your Web3Forms access key
   - `VITE_SITE_URL` = your deployed URL (e.g., `https://technoflora.vercel.app`)
6. Click **Deploy**.

### Connecting a Custom Domain
- Vercel hosting, SSL certificates, and deployments are free on the Hobby plan.
- **Note:** Registering a custom domain name (e.g., `technoflora.com` or `.eg`) through a domain registrar is the **only paid part**.
- Once purchased, go to **Vercel Project → Settings → Domains**, add your domain, and update the DNS records at your registrar as shown by Vercel. Also update the canonical/OG URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

---

## Updating Content, Images, Videos & Locations

### 1. Updating Text & Translations
All visible English and Arabic text is stored in:
- `src/locales/en.json`
- `src/locales/ar.json`

Keep the JSON key structure identical across both files.

### 2. Updating Contact Info (Phone, WhatsApp, Email, TikTok)
Edit `src/config/site.ts` — it is the single source of truth for:
- `email`
- `phoneDisplay` & `phoneHref`
- `whatsappNumber` & prefilled WhatsApp message helper `getWhatsAppUrl()`
- `tiktokUrl` & `tiktokHandle`

### 3. Replacing or Adding Images & Videos
1. Place product photos inside `public/images/` (e.g., `closed-petals.jpg`, `installation.jpg`).
2. Place operating videos inside `public/videos/` (e.g., `smart-flower-demo.mp4`).
3. Update `src/config/images.ts`:
   - Set `src: '/images/your-file.jpg'` and matching `width` and `height`.
   - For videos, set `mediaType: 'video'` and `videoSrc: '/videos/your-video.mp4'`.
   - For team photography, update `PRODUCT_IMAGES.teamPhoto.src` in `src/config/images.ts`.

### 4. Updating Distribution Locations
Edit `src/config/locations.ts` and the corresponding labels in `src/locales/en.json` and `src/locales/ar.json` under `distribution.slots`.
"# techno-flora" 
