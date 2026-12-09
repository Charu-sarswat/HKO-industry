# HKO Industries Website

Official website for **HKO Industries Private Limited** — an IATF 16949:2016 and ISO 9001:2015 certified manufacturer of precision plastic injection moulded parts and sub-assemblies at IMT Bawal, Rewari, Haryana.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)

## Project Structure

```text
├── public/
│   ├── images/                 # Static images (logo, shop floor, products, machinery, gallery)
│   ├── apple-touch-icon.png
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon.png
│   └── site.webmanifest
├── src/
│   ├── components/
│   │   ├── common/             # Shared SVG symbol definitions
│   │   ├── layout/             # TopBar, Header, Footer, WhatsAppButton
│   │   └── sections/           # Hero, Clients, About, Stats, Products, Capabilities, Process, Quality, Infrastructure, Team, Contact
│   ├── data/
│   │   └── siteData.ts         # Structured content and asset paths
│   ├── hooks/
│   │   ├── useReveal.ts        # IntersectionObserver scroll-reveal hook
│   │   └── useTilt.ts          # 3D tilt, glare, and touch-scroll tilt hook
│   ├── styles/
│   │   └── global.css          # Tailwind CSS v4 theme tokens, keyframes, and 3D effects
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```
