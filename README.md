# PlayPal Online Arcade (Next.js on Cloudflare)

PlayPal is an online arcade for free HTML5, Flash/Ruffle, and retro console games. It is built with Next.js 14, TypeScript, Tailwind CSS, Three.js, and the Web Audio API, and is optimized for static deployment on **Cloudflare Pages** at https://playpal.tech.

---

## 🚀 Key Features

- **Interactive 3D Background**: Live Three.js starfield and animated cyber neon grid responsive to mouse movement.
- **Interactive 3D Tilt Cards**: Dynamic holographic sheen and 3D card tilt on hover.
- **Theater Mode & Sandbox**:
  - Live interactive Three.js 3D viewport (e.g. *Noob's Sand Art 3D* voxel preview).
  - Sandboxed `iframe` runner for real playable HTML5 games (includes *Degenerate Coast Idle*).
  - High score leaderboards, fullscreen mode, and instant game link sharing.
- **Web Audio SFX**: Built-in Web Audio API sound synthesizer with mute/unmute toggle.
- **Game Submission**: In-browser submission form that immediately adds new games to the live catalog preview.
- **Filters & Search**: Fast category filtering (Three.js, HTML5 Canvas, Idle/RPG, Puzzle, Racing, Strategy), favorites bookmarking via `localStorage`, and search.
- **SEO-ready collections**: Static, indexable game and platform collections with canonical URLs, social metadata, structured data, sitemap, and robots rules.

---

## 🛠️ Local Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

---

## ☁️ Deploying to Cloudflare Pages

### Option 1: Git Integration (Recommended)
1. Push your repository to GitHub or GitLab.
2. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository and configure the build settings:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Node.js version**: `20.x` (or add environment variable `NODE_VERSION=20.12.0`)
4. Click **Save and Deploy**. Your site will be live across Cloudflare's global edge network!

### Option 2: Direct Upload via Wrangler CLI
If you want to deploy directly from your local terminal:

```bash
# 1. Build the static site
npm run build

# 2. Deploy the 'out' directory with Wrangler
  npx wrangler pages deploy out --project-name=playpal
```
