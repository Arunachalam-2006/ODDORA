<div align="center">

# Oddora

**A bold, responsive creative agency homepage built with Next.js**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-087EA4?style=for-the-badge&logo=react)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-d7ff3f?style=for-the-badge)](#license)

[View sections](#-sections) · [Get started](#-get-started) · [Project structure](#-project-structure) · [Features](#-features)

</div>

## ✨ Overview

Oddora is a modern, mobile-first agency experience featuring expressive typography, custom graphics, polished interactions, and a clean component architecture.

<details open>
<summary><strong>🎨 Design highlights</strong></summary>

- Editorial hero with animated abstract artwork
- Three structured service cards
- Responsive four-project portfolio grid
- Accessible contact form with validation and success state
- Mobile navigation and reduced-motion support

</details>

## 🧭 Sections

| Section | Purpose |
|---|---|
| [Hero](src/components/sections/HeroSection.jsx) | Agency identity, value proposition, and primary calls to action |
| [Services](src/components/sections/ServicesSection.jsx) | Brand strategy, digital design, and development |
| [Portfolio](src/components/sections/PortfolioSection.jsx) | Selected work presented in a responsive grid |
| [Contact](src/components/sections/ContactSection.jsx) | Validated inquiry form and success feedback |

## 🚀 Get started

### Prerequisites

- Node.js 18.18 or newer
- npm

### Local setup

```bash
git clone https://github.com/Arunachalam-2006/ODDORA.git
cd ODDORA
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## 🗂 Project structure

```text
app/
├── layout.jsx          # App Router layout and metadata
└── page.jsx            # Homepage entry
src/
├── components/
│   ├── layout/         # Header and footer
│   ├── sections/       # Individual homepage sections
│   └── ui/             # Reusable UI elements
├── data/
│   └── content.js      # Portfolio and service content
├── hooks/
│   ├── useContactForm.js
│   └── useMenuToggle.js
├── App.jsx             # Page composition
└── App.css             # Homepage styling
```

## 🛠 Tech stack

- **Framework:** Next.js 15 App Router
- **UI:** React 19
- **Styling:** CSS
- **Quality:** ESLint

## ✅ Features

- Fully responsive desktop, tablet, and mobile layouts
- Reusable components and custom React hooks
- Semantic HTML and keyboard-friendly controls
- Native form validation
- Reduced-motion accessibility preference
- App Router SEO metadata

## 📷 Image credits

The locally optimized WebP images are sourced from Unsplash and used under the
[Unsplash License](https://unsplash.com/license):

- [Creative studio](https://images.unsplash.com/photo-1556761175-b413da4baf72)
- [Brand design](https://images.unsplash.com/photo-1558655146-d09347e92766)
- [Web design](https://images.unsplash.com/photo-1559028012-481c04fa702d)
- [Digital art](https://images.unsplash.com/photo-1550745165-9bc0b252726f)
- [Marketing workspace](https://images.unsplash.com/photo-1533750516457-a7f992034fec)

## 📦 Deployment

The project can be deployed directly to [Vercel](https://vercel.com/new):

1. Import this repository.
2. Keep the detected Next.js framework settings.
3. Deploy from the `main` branch.

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request.

## 📄 License

MIT

---

<div align="center">
Made with care for the web.
</div>
