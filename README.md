<p align="center">
  <img src="public/favicon.svg" width="64" height="64" alt="LinkVerse" />
</p>

<h1 align="center">LINKVERSE</h1>

<p align="center">
  <strong>Deconstructivist Navigation Portal</strong><br/>
  <sub>A personal link hub inspired by Japanese magazine editorial design, cyberpunk aesthetics, and deconstructivist typography.</sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express" alt="Express 5" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?style=flat-square&logo=framer" alt="Framer Motion" />
</p>

---

## Overview

LinkVerse is a self-hosted navigation site that treats your bookmark collection as a visual art piece. Instead of a plain list of links, it presents them as a **bento-grid editorial layout** wrapped in glitch effects, CRT scanlines, Japanese typographic fragments, and magazine print conventions.

### Design Language

- **Deconstructivist typography** — Fragmented title reveals, displaced text layers, broken grid alignments
- **Japanese magazine print** — Crop marks, registration marks, margin annotations (Japanese/English), colophon sections
- **Cyberpunk / Retrofuturism** — CRT scanlines, film grain noise, glitch displacement, neon glow accents
- **Industrial editorial** — Monospaced labels, barcode decorations, systematic numbering, grid backgrounds

## Features

### Home Page

| Feature | Description |
|---------|-------------|
| **Hero Section** | Animated deconstructed title with letter-by-letter motion, magazine issue badge (VOL.02), and Japanese feature strip |
| **Info Panel** | Real-time clock, multi-language date (EN/JP/CN), 24 solar terms (二十四節気), weather widget, upcoming festivals |
| **Bento Grid** | Asymmetric card layout with 5 variants (large / medium / small / wide / tall), adaptive gap filling, scroll-triggered animations |
| **Link Cards** | Category tags, hover glitch effects, scan line animation, lock badges for private links |
| **Decorative Layer** | Crop marks, kanji parallax, geometric lines, barcodes, registration marks, tear lines |
| **Visual Effects** | Full-page CRT scanlines, film grain noise, subtle grid pattern background |

### Console (Admin)

| Feature | Description |
|---------|-------------|
| **Link Management** | Full CRUD — add, edit, delete links with title, URL, description, category, emoji, and visibility control |
| **Visibility Control** | Per-link public / private toggle. Private links only appear when authenticated |
| **Theme Editor** | Configure site accent color via RGB values. Derived palette (deep, light, neon, glow) updates the entire UI in real time |
| **Factory Reset** | Restore all links to defaults with one click |

### Authentication

- First-time setup modal to create a password
- SHA-256 client-side hashing, server-side hash comparison
- Token-based session management
- Password change support

### Backend Persistence

- Express 5 server with JSON file storage
- All links and auth data survive browser cache clearing
- RESTful API for links and authentication

## Tech Stack

```
Frontend                    Backend
├── React 19                ├── Express 5
├── TypeScript 6.0          ├── Node.js + tsx
├── Vite 8                  ├── JSON file storage
├── React Router 7          └── Token-based auth
├── Framer Motion 12
├── CSS Modules
└── CSS Custom Properties
```

**Fonts**: Noto Serif JP / Playfair Display / Space Grotesk / JetBrains Mono

## Quick Start

### Prerequisites

- Node.js >= 18
- pnpm >= 9

### Install & Run

```bash
# Clone
git clone https://github.com/alsdhkauuhw/LinkVerse.git
cd LinkVerse

# Install dependencies
pnpm install

# Start both frontend + backend
pnpm dev:all
```

The frontend runs on `http://localhost:5173` and the backend API on `http://localhost:3001`.

### Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start Vite dev server (frontend only) |
| `pnpm dev:server` | Start Express server (backend only) |
| `pnpm dev:all` | Start frontend + backend concurrently |
| `pnpm build` | TypeScript check + production build |
| `pnpm lint` | Run ESLint |
| `pnpm preview` | Preview production build |

### First-Time Setup

1. Open `http://localhost:5173` in your browser
2. Click **LOGIN** in the top-right nav
3. You'll be prompted to set up a password (first time only)
4. After login, navigate to **CONSOLE** to manage links and theme

## Project Structure

```
LinkVerse/
├── public/                     # Static assets (favicon, icons)
├── server/
│   ├── index.ts                # Express entry point (port 3001)
│   ├── utils.ts                # JSON file read/write helpers
│   ├── routes/
│   │   ├── links.ts            # /api/links CRUD routes
│   │   └── auth.ts             # /api/auth routes
│   └── data/
│       ├── links.json          # Persistent link storage
│       └── auth.json           # Password hash storage
├── src/
│   ├── App.tsx                 # Root providers & routing
│   ├── pages/
│   │   ├── HomePage.tsx        # Landing page
│   │   └── ConsolePage.tsx     # Admin console (auth-guarded)
│   ├── components/
│   │   ├── home/               # Hero, InfoPanel, LinkGrid, LinkCard, DecoLayer
│   │   ├── layout/             # PageShell (nav, overlays, modals)
│   │   ├── console/            # LinkTable, LinkEditor, ThemeEditor
│   │   ├── auth/               # LoginModal, SetupModal
│   │   ├── effects/            # GlitchText, Barcode, Scanline, Noise, Grid
│   │   └── ui/                 # Modal
│   ├── hooks/                  # useAuth, useLinks, useTheme, useWeather, useMouseParallax
│   ├── utils/                  # storage, crypto, calendar, color, random
│   ├── data/                   # defaultLinks, decorativeText
│   ├── types/                  # link.ts, auth.ts
│   └── styles/                 # variables.css, base.css, animations.css
├── vite.config.ts              # Vite config with API proxy
├── package.json
└── tsconfig.json
```

## API Reference

### Links

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/links` | Get all links |
| `POST` | `/api/links` | Create a new link |
| `PUT` | `/api/links/:id` | Update a link |
| `DELETE` | `/api/links/:id` | Delete a link |
| `POST` | `/api/links/reset` | Reset to default links |

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/auth/status` | Check if password is configured |
| `POST` | `/api/auth/setup` | Set initial password |
| `POST` | `/api/auth/login` | Login (returns token) |
| `POST` | `/api/auth/logout` | Logout (invalidate token) |
| `POST` | `/api/auth/change-password` | Change password |

## Theme System

The accent color system derives an entire palette from a single RGB input:

```
Input: RGB(107, 63, 160)
  ├── --color-violet-deep     (40% lightness)
  ├── --color-violet           (base)
  ├── --color-violet-light     (135% lightness, 85% saturation)
  ├── --color-violet-neon      (150% lightness, 110% saturation)
  ├── --color-violet-glow      (base @ 25% alpha)
  └── --color-accent-a4~a30   (alpha variants for backgrounds/borders)
```

All UI elements reference CSS custom properties, so changing the accent color in the console updates the entire site instantly.

## Docker Deployment

### Image

```
docker.io/vbblszh0338735/linkverse:v1.0.1
```

### Quick Run

```bash
docker run -d \
  --name linkverse \
  -p 3001:3001 \
  -v linkverse-data:/app/server/data \
  vbblszh0338735/linkverse:v1.0.1
```

Open `http://localhost:3001` in your browser.

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3001` | Server listen port |

### Docker Compose

```yaml
services:
  linkverse:
    image: vbblszh0338735/linkverse:v1.0.1
    container_name: linkverse
    ports:
      - "3001:3001"
    volumes:
      - linkverse-data:/app/server/data
    restart: unless-stopped

volumes:
  linkverse-data:
```

```bash
docker compose up -d
```

### Build from Source

```bash
git clone https://github.com/alsdhkauuhw/LinkVerse.git
cd LinkVerse
docker buildx build --platform linux/amd64 -t linkverse:local .
docker run -d -p 3001:3001 -v linkverse-data:/app/server/data linkverse:local
```

## Kubernetes Deployment

K8s manifests are in the `k8s/` directory.

```bash
# Apply all resources (namespace, PVC, deployment, service)
kubectl apply -f k8s/deployment.yaml

# Check status
kubectl get pods -n linkverse
kubectl get svc -n linkverse
```

The service is exposed via **NodePort 30082**. Access the site at `http://<node-ip>:30082`.

## License

MIT
