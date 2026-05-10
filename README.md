<p align="center">
  <img src="public/favicon.svg" width="64" height="64" alt="LinkVerse" />
</p>

<h1 align="center">LINKVERSE</h1>

<p align="center">
  <strong>Deconstructivist Navigation Portal</strong><br/>
  <sub>A personal link hub inspired by Japanese magazine editorial design, cyberpunk aesthetics, and deconstructivist typography.</sub>
</p>

<p align="center">
  <a href="https://linkverse.kunkunout.com/">Live Demo</a> |
  <a href="#%E4%B8%AD%E6%96%87%E4%BB%8B%E7%BB%8D">中文介绍</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express" alt="Express 5" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?style=flat-square&logo=framer" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Docker-Alpine-2496ED?style=flat-square&logo=docker" alt="Docker" />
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
| **Info Panel** | Real-time clock, multi-language date (EN/JP/CN), 24 solar terms, weather widget, upcoming festivals |
| **Bento Grid** | Asymmetric card layout with 5 variants (large / medium / small / wide / tall), adaptive gap filling, scroll-triggered animations |
| **Link Cards** | Category tags, hover glitch effects, scan line animation, lock badges for private links |
| **Decorative Layer** | Crop marks, kanji parallax, geometric lines, barcodes, registration marks, tear lines |
| **Visual Effects** | Full-page CRT scanlines, film grain noise, subtle grid pattern background |

### Console (Admin)

| Feature | Description |
|---------|-------------|
| **Link Management** | Full CRUD — add, edit, delete links with title, URL, description, category, emoji, and visibility control |
| **Visibility Control** | Per-link public / private toggle. Private links only appear when authenticated |
| **Theme Editor** | Configure site accent color via RGB values. Derived palette updates the entire UI in real time. Persisted to backend. |
| **Factory Reset** | Restore all links to defaults with one click |

### Authentication

- First-time setup modal to create a password
- SHA-256 client-side hashing, server-side hash comparison
- Token-based session management
- Password change support

### Backend Persistence

- Express 5 server with JSON file storage
- All links, auth, and theme data survive browser cache clearing
- RESTful API for links, authentication, and theme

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
│   │   ├── auth.ts             # /api/auth routes
│   │   └── theme.ts            # /api/theme routes
│   └── data/
│       ├── links.json          # Persistent link storage
│       ├── auth.json           # Password hash storage
│       └── theme.json          # Theme color storage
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
├── k8s/
│   └── deployment.yaml         # Kubernetes manifests
├── Dockerfile                  # Multi-stage Alpine build
├── vite.config.ts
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

### Theme

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/theme` | Get current theme color |
| `PUT` | `/api/theme` | Set theme color `{accentR, accentG, accentB}` |
| `DELETE` | `/api/theme` | Reset to default theme |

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

All UI elements reference CSS custom properties, so changing the accent color in the console updates the entire site instantly. Theme configuration is persisted to the backend.

## Docker Deployment

### Image

```
docker.io/vbblszh0338735/linkverse:v1.0.2
```

### Quick Run

```bash
docker run -d \
  --name linkverse \
  -p 3001:3001 \
  -v linkverse-data:/app/server/data \
  vbblszh0338735/linkverse:v1.0.2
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
    image: vbblszh0338735/linkverse:v1.0.2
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
# Apply all resources (namespace, PVC, deployment, service, cloudflare tunnel)
kubectl apply -f k8s/deployment.yaml

# Check status
kubectl get pods -n linkverse
kubectl get svc -n linkverse
```

The service is exposed via **NodePort 30082**. Access the site at `http://<node-ip>:30082`.

---

## 中文介绍

### 概述

LinkVerse 是一个自托管的个人导航站，将你的书签集合转化为视觉艺术作品。它不是简单的链接列表，而是以 **Bento 网格编辑排版** 呈现，配合故障特效、CRT 扫描线、日式排版元素和杂志印刷风格。

**在线演示**: [https://linkverse.kunkunout.com/](https://linkverse.kunkunout.com/)

### 设计语言

- **解构主义排版** — 碎片化标题动画、错位文字层、打破网格对齐
- **日本杂志印刷** — 裁切标记、套准标记、页边注释（日/英）、版权页
- **赛博朋克 / 复古未来** — CRT 扫描线、胶片噪点、故障位移、霓虹辉光
- **工业编辑风** — 等宽字体标签、条形码装饰、系统化编号、网格背景

### 功能特性

#### 首页

- **Hero 区域** — 逐字动画解构标题、杂志期刊徽章（VOL.02）、日语特性条
- **信息面板** — 实时时钟、多语言日期（EN/JP/CN）、二十四节气、天气组件、节日倒计时
- **Bento 网格** — 5 种卡片变体的非对称布局，自适应间隙填充，滚动触发动画
- **链接卡片** — 分类标签、悬停故障特效、扫描线动画、私有链接锁定标记
- **装饰层** — 裁切标记、汉字视差、几何线条、条形码、套准标记、撕裂线
- **视觉特效** — 全屏 CRT 扫描线、胶片噪点、微妙网格背景

#### 控制台（管理后台）

- **链接管理** — 完整的增删改查，支持标题、URL、描述、分类、Emoji、可见性控制
- **可见性控制** — 逐链接 公开/私有 切换，私有链接仅登录后可见
- **主题编辑器** — 通过 RGB 值配置站点主题色，派生色盘实时更新全站 UI，主题色后端持久化
- **恢复出厂** — 一键恢复默认链接

#### 认证系统

- 首次使用时弹出密码设置弹窗
- SHA-256 前端哈希 + 后端比对
- Token 会话管理
- 支持修改密码

#### 后端持久化

- Express 5 + JSON 文件存储
- 链接、认证、主题数据全部服务端持久化，清除浏览器缓存不会丢失
- RESTful API

### 技术栈

| 前端 | 后端 |
|------|------|
| React 19 | Express 5 |
| TypeScript 6.0 | Node.js + tsx |
| Vite 8 | JSON 文件存储 |
| React Router 7 | Token 认证 |
| Framer Motion 12 | |
| CSS Modules + CSS 变量 | |

**字体**: Noto Serif JP / Playfair Display / Space Grotesk / JetBrains Mono

### 快速开始

#### 环境要求

- Node.js >= 18
- pnpm >= 9

#### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/alsdhkauuhw/LinkVerse.git
cd LinkVerse

# 安装依赖
pnpm install

# 同时启动前后端
pnpm dev:all
```

前端运行在 `http://localhost:5173`，后端 API 运行在 `http://localhost:3001`。

#### 首次配置

1. 浏览器打开 `http://localhost:5173`
2. 点击右上角 **LOGIN**
3. 首次使用会弹出密码设置弹窗
4. 登录后进入 **CONSOLE** 管理链接和主题

### Docker 部署

```bash
# 快速启动
docker run -d \
  --name linkverse \
  -p 3001:3001 \
  -v linkverse-data:/app/server/data \
  vbblszh0338735/linkverse:v1.0.2

# 或使用 Docker Compose
docker compose up -d
```

镜像地址：`docker.io/vbblszh0338735/linkverse:v1.0.2`

### Kubernetes 部署

```bash
# 部署所有资源（命名空间、持久卷、部署、服务、Cloudflare 隧道）
kubectl apply -f k8s/deployment.yaml

# 查看状态
kubectl get pods -n linkverse
```

服务通过 **NodePort 30082** 暴露，访问 `http://<节点IP>:30082`。

### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/links` | 获取所有链接 |
| `POST` | `/api/links` | 新增链接 |
| `PUT` | `/api/links/:id` | 更新链接 |
| `DELETE` | `/api/links/:id` | 删除链接 |
| `POST` | `/api/links/reset` | 重置为默认链接 |
| `GET` | `/api/auth/status` | 检查认证状态 |
| `POST` | `/api/auth/setup` | 首次设置密码 |
| `POST` | `/api/auth/login` | 登录 |
| `POST` | `/api/auth/logout` | 登出 |
| `POST` | `/api/auth/change-password` | 修改密码 |
| `GET` | `/api/theme` | 获取主题色 |
| `PUT` | `/api/theme` | 设置主题色 |
| `DELETE` | `/api/theme` | 重置主题色 |

## License

MIT
