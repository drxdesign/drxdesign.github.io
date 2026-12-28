<div align="center">

<br/>

                           ```
                          ██████╗ ██████╗ ██╗  ██╗██████╗ ███████╗███████╗██╗ ██████╗ ███╗   ██╗
                          ██╔══██╗██╔══██╗╚██╗██╔╝██╔══██╗██╔════╝██╔════╝██║██╔════╝ ████╗  ██║
                          ██║  ██║██████╔╝ ╚███╔╝ ██║  ██║█████╗  ███████╗██║██║  ███╗██╔██╗ ██║
                          ██║  ██║██╔══██╗ ██╔██╗ ██║  ██║██╔══╝  ╚════██║██║██║   ██║██║╚██╗██║
                          ██████╔╝██║  ██║██╔╝ ██╗██████╔╝███████╗███████║██║╚██████╔╝██║ ╚████║
                          ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚══════╝╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝
                          ```

### `< Personal Portfolio />`

_Crafted with precision · Animated with intent · Built to impress_

<br/>

[![Astro](https://img.shields.io/badge/Astro-6.x-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![MIT License](https://img.shields.io/badge/License-MIT-9FE45A?style=for-the-badge)](LICENSE)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub_Pages-181717?style=for-the-badge&logo=github&logoColor=white)](https://drxdesign.github.io)

<br/>

<!-- Replace the src below with your actual preview image -->
<img src="public/preview.png" alt="DRXDESIGN Portfolio — Desktop & Mobile Preview" width="100%" style="border-radius:12px;" />

<br/><br/>

</div>

---

## 🎬 Demo

<div align="center">

<a href="docs/demo.mp4"><img src="docs/demo.gif" alt="Screen recording of the portfolio: a layered 3D portrait that follows the pointer, then project cards that tilt on hover" width="100%" /></a>

[Watch the full-quality video](docs/demo.mp4)

</div>

---

## ✦ Built With

<div align="center">

|                                                                             | Technology                                  | Version | Role                  |
| --------------------------------------------------------------------------- | ------------------------------------------- | ------- | --------------------- |
| <img src="https://astro.build/favicon.svg" width="20" />                    | [**Astro.js**](https://astro.build)         | `6.x`   | Static site framework |
| <img src="https://tailwindcss.com/favicons/favicon-32x32.png" width="20" /> | [**Tailwind CSS**](https://tailwindcss.com) | `4.x`   | Utility-first styling |
| <img src="https://pages.github.com/images/favicon.ico" width="20" />        | **GitHub Pages**                            | —       | Hosting & deployment  |

</div>

---

## ✨ Features

```
  ◆  Layered 3D portrait           — Tilts with the mouse, closes up on scroll
  ◆  Perspective floor grid        — Moving depth behind the hero
  ◆  3D headline entrance          — Lines swing into place on load
  ◆  Tilting project cards         — Soft light follows the cursor
  ◆  Typing animation              — Cycles through roles
  ◆  Scroll-reveal animations      — Sections rise in on scroll
  ◆  Pause motion button           — Reduced-motion settings are respected
  ◆  Mobile slide-in menu          — Full-screen overlay
  ◆  Contact form                  — Uses Formspree (add your form ID first)
  ◆  Static output                 — Small scripts, no UI framework
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v22.23.4+`
- **npm** or **pnpm**

### Install & Run

```bash
# 1 — Clone the repository
git clone https://github.com/drxdesign/drxdesign.github.io.git
cd drxdesign.github.io

# 2 — Install dependencies
npm install

# 3 — Start the dev server
npm run dev
# ┌─────────────────────────────────────────┐
# │  🚀  http://localhost:4321              │
# └─────────────────────────────────────────┘

# 4 — Build for production
npm run build

# 5 — Preview the production build
npm run preview
```

---

## 📁 Project Structure

```
drxdesign.github.io/
│
├── 📂 public/
│   ├── favicon.svg           — Site icon
│   ├── cv.pdf                ← Add your CV, then set hasCv in Navbar.astro
│   ├── profile.jpg           ← Add your photo here
│   └── preview.png           ← Add your preview image here
│
├── 📂 src/
│   ├── 📂 components/
│   │   ├── Navbar.astro      — Sticky nav + mobile menu
│   │   ├── Hero.astro        — Typing animation + 3D portrait
│   │   ├── About.astro       — Skills bars (scroll-animated)
│   │   ├── Work.astro        — Project cards with mockups
│   │   ├── Contact.astro     — Form wired to Formspree
│   │   ├── Footer.astro      — Footer with social links
│   │   └── SocialLinks.astro — Reusable icon row
│   │
│   ├── 📂 layouts/
│   │   └── Layout.astro      — Base HTML shell
│   │
│   ├── 📂 pages/
│   │   └── index.astro       — Main page entry point
│   │
│   ├── 📂 scripts/
│   │   ├── depth.ts          — 3D tilt + pause motion
│   │   └── scrollReveal.ts   — IntersectionObserver reveal
│   │
│   └── 📂 styles/
│       ├── depth.css         — 3D and motion styles
│       └── global.css        — Global styles + Tailwind theme
│
├── astro.config.mjs           — Astro configuration
├── postcss.config.mjs         — PostCSS + Tailwind 4 setup
└── package.json
```

---

## 🎨 Customisation

| What            | Where                              | How                                          |
| --------------- | ---------------------------------- | -------------------------------------------- |
| Name & tagline  | `src/components/Hero.astro`        | Edit the `<h1>` and subtitle text            |
| Profile photo   | `public/profile.jpg`               | Replace the file, keep the same name         |
| Typing words    | `src/components/Hero.astro`        | Edit the `words` array in the `<script>`     |
| Skills & levels | `src/components/About.astro`       | Edit the `skills` array                      |
| Projects        | `src/components/Work.astro`        | Edit the `projects` array                    |
| Social links    | `src/components/SocialLinks.astro` | Edit the `links` array                       |
| Contact info    | `src/components/Contact.astro`     | Edit the `contactInfo` array                 |
| Brand colour    | `src/styles/global.css`            | Change `--color-accent: #9FE45A` in `@theme` |

---

## 📬 Contact Form

The form sends directly to email using **Formspree**.

To connect your own email:

1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form and copy your endpoint URL
3. Open `src/components/Contact.astro` and replace:

```js
// Find this line and swap in your own endpoint
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

> On first submission, Formspree will send a confirmation email — click it to activate delivery.

**Alternatives:**

- [EmailJS](https://emailjs.com) — client-side email, no backend needed
- Custom API route at `src/pages/api/contact.ts`

---

## 🚢 Deployment

This site auto-deploys to **GitHub Pages** on every push to `main`.

```bash
git add .
git commit -m "update portfolio"
git push
# ✓ GitHub Actions builds and deploys automatically
```

Live at → **[drxdesign.github.io](https://drxdesign.github.io)**

---

## 📄 License

```
MIT License — use it however you like.
```

---

<div align="center">

<br/>

_Designed & built by_ **DRX Design**

[![Visit Site](https://img.shields.io/badge/Visit_Site-drxdesign.github.io-9FE45A?style=for-the-badge&logo=googlechrome&logoColor=black)](https://drxdesign.github.io)

<br/>

</div>
