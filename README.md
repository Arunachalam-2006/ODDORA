<div align="center">

# ODDORA

**An editorial, responsive creative agency homepage built with Next.js 15 App Router.**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-087EA4?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-Design_Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![ESLint](https://img.shields.io/badge/ESLint-Flat_Config-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)

[Overview](#-overview) · [Architecture](#-architecture--key-decisions) · [Structure](#-project-structure) · [Getting Started](#-getting-started) · [Customization](#-customization)

</div>

---

## ✨ Overview

**Oddora** is a clean, mobile-first design agency homepage built without heavy UI libraries or pre-built templates. It focuses on editorial typography, disciplined component boundaries, smooth interactions, accessibility, and cohesive light/dark theming.

### Highlights

- **Floating glass navbar** — Transitions smoothly on scroll with active section scroll-spy, SVG theme toggle, and a full-screen mobile drawer (`Esc` to close, scroll lock)
- **Editorial hero** — Balanced two-column layout with `next/image` priority optimization and self-hosted `next/font/google` typography
- **Services grid** — Three structured service cards featuring custom SVG icons, deliverable tags, and scroll-synced stagger animations
- **Interactive portfolio** — Responsive 2×2 project grid with accessible case-study preview modals (`Esc` / backdrop click to close, focus restoration)
- **Honest contact flow** — Inline field-level validation, preserved values when editing, one-click email copy, and a transparent `mailto:` handoff instead of a fake backend confirmation
- **Flash-free dark mode** — Persistent light/dark theme with a pre-paint bootstrap script and dedicated obsidian contrast bands for Portfolio and Footer in both themes
- **Accessible by default** — Semantic landmarks, skip-to-content link, keyboard-friendly controls, and full `prefers-reduced-motion` support

---

## 🏗 Architecture & Key Decisions

| Decision | Why |
|---|---|
| **Server-first component split** | `app/layout.jsx`, `app/page.jsx`, `App.jsx`, `HeroSection`, `ServicesSection`, `PortfolioSection`, `Footer`, and `Logo` stay Server Components; `'use client'` is isolated to interactive leaves (`Header`, `PortfolioGrid`, `ProjectModal`, `ContactSection`, `RevealObserver`). |
| **Zero-FOUC theming** | A small inline script in `app/layout.jsx` sets `data-theme` on `<html>` before first paint, synced with `useSyncExternalStore` in `useTheme.js` to stay hydration-safe under React 19. |
| **Dedicated contrast bands** | Portfolio and Footer use `--band-*` tokens instead of swapping `--text` and `--paper`, keeping them deep charcoal in both light and dark modes with crisp legibility. |
| **Zero UI-framework bloat** | Built with clean semantic HTML and custom CSS design tokens instead of heavy template kits. |
| **No unnecessary complexity** | Single-page homepage following the assignment scope directly—no fake auth, mock database, or misleading backend send states. |

---

## 🧭 Sections

| Section | Component | Purpose |
|---|---|---|
| **Hero** | [HeroSection.jsx](src/components/sections/HeroSection.jsx) | Agency identity, value proposition, optimized artwork, and primary CTAs |
| **Services** | [ServicesSection.jsx](src/components/sections/ServicesSection.jsx) | Brand identity, web design & development, and digital marketing cards |
| **Portfolio** | [PortfolioSection.jsx](src/components/sections/PortfolioSection.jsx) | Selected work grid opening interactive case-study preview modals |
| **Contact** | [ContactSection.jsx](src/components/sections/ContactSection.jsx) | Validated inquiry form with inline errors and `mailto:` handoff |

---

## 🗂 Project Structure

```text
ODDORA/
├── app/
│   ├── layout.jsx                # Root layout, Google Fonts, SEO/OG metadata, theme bootstrap
│   └── page.jsx                  # Homepage route entry
├── public/
│   ├── favicon.svg               # Brand favicon
│   └── images/                   # Locally bundled, optimized WebP imagery (5 assets)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx        # Sticky glass navbar, scroll-spy, theme toggle, mobile drawer
│   │   │   └── Footer.jsx        # Contrast footer band with navigation and contact links
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ServicesSection.jsx
│   │   │   ├── PortfolioSection.jsx
│   │   │   └── ContactSection.jsx
│   │   └── ui/
│   │       ├── Logo.jsx          # SVG brand mark and wordmark
│   │       ├── PortfolioGrid.jsx # Interactive card grid owning modal state
│   │       ├── ProjectModal.jsx  # Accessible case-study preview dialog
│   │       ├── RevealObserver.jsx# Client wrapper driving scroll-reveal animations
│   │       ├── SectionHeading.jsx# Reusable eyebrow + heading block
│   │       └── ServiceIcon.jsx   # Crisp custom SVG icons for service cards
│   ├── data/
│   │   └── content.js            # Single source of truth for nav, services, and projects
│   ├── hooks/
│   │   ├── useActiveSection.js   # Scroll-spy active link + scrolled header detection
│   │   ├── useContactForm.js     # Form state, inline validation, mailto builder, email copy
│   │   ├── useMenuToggle.js      # Mobile drawer state, Escape close, resize reset, scroll lock
│   │   ├── useRevealAnimation.js # IntersectionObserver scroll reveals + reduced-motion check
│   │   └── useTheme.js           # localStorage + OS preference theme store
│   ├── App.jsx                   # Page composition (Server Component)
│   ├── App.css                   # Layout, component, modal, responsive, and motion styles
│   └── index.css                 # Light/dark design tokens, resets, and base rules
├── eslint.config.js              # ESLint 9 flat configuration
└── package.json                  # Scripts and minimal Next.js/React dependencies
```

---

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 19
- **Fonts & Media:** `next/font/google` (`DM Sans`, `Manrope`, `Instrument Serif`) and `next/image`
- **Styling:** Vanilla CSS with custom light/dark design tokens
- **Linting:** ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `18.18+` (Node 20+ recommended)
- **npm**

### Local Setup

```bash
git clone https://github.com/Arunachalam-2006/ODDORA.git
cd ODDORA
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## 🎨 Customization

- **Copy, services & portfolio items:** Edit [src/data/content.js](src/data/content.js)
- **Brand colors & theme tokens:** Edit `:root` and `:root[data-theme='dark']` in [src/index.css](src/index.css)
- **Contact email address:** Update `hello@oddora.studio` in [ContactSection.jsx](src/components/sections/ContactSection.jsx), [useContactForm.js](src/hooks/useContactForm.js), and [Footer.jsx](src/components/layout/Footer.jsx)
- **SEO & OpenGraph metadata:** Edit `metadata` and `viewport` in [app/layout.jsx](app/layout.jsx)
- **Images:** Replace WebP files in `public/images/` and keep filenames matched in [src/data/content.js](src/data/content.js) and [HeroSection.jsx](src/components/sections/HeroSection.jsx)

---

## ✉️ Contact Form Behavior & Assumptions

- The contact form validates **Name**, **Email**, and **Message** (minimum 10 characters) inline with accessible error attributes (`aria-invalid`, `aria-describedby`).
- Submitting does **not** claim to send data to a backend server. Instead, it constructs a pre-filled `mailto:` link so the visitor can review and send the inquiry via their email client.
- Clicking **Edit inquiry** preserves all entered text; **Start over** resets the form.
- To connect a real backend later, replace `submitInquiry` in [useContactForm.js](src/hooks/useContactForm.js) with a Next.js Route Handler or form provider (e.g., Resend, Formspree).

---

## ♿ Accessibility & Performance

- Skip-to-content link and semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Visible keyboard focus states, Escape-to-close on modal and mobile drawer, focus restoration when closing project previews
- Full `prefers-reduced-motion: reduce` support across animations and transitions
- Static prerendering (`/` route ~`10 kB` + shared Next.js runtime), optimized WebP imagery via `next/image`, and zero-CLS fonts via `next/font/google`

---

## 📷 Image Credits

Locally bundled WebP images are sourced from Unsplash under the [Unsplash License](https://unsplash.com/license):

- [Creative studio](https://images.unsplash.com/photo-1556761175-b413da4baf72)
- [Brand design](https://images.unsplash.com/photo-1558655146-d09347e92766)
- [Web design](https://images.unsplash.com/photo-1559028012-481c04fa702d)
- [Digital art](https://images.unsplash.com/photo-1550745165-9bc0b252726f)
- [Marketing workspace](https://images.unsplash.com/photo-1533750516457-a7f992034fec)

---

## 📦 Deployment

Deploy directly with **Vercel**:

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the auto-detected **Next.js** build settings and deploy.
4. Add your live deployment URL at the top of this README.

---

## 📄 License

MIT
