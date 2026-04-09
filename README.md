# 🚀 CosmosHub — Beyond Earth, Into Infinity

A full-stack space exploration website built with **Next.js 14**, **Three.js**, **Framer Motion**, and **NASA's official APIs**.

![CosmosHub Preview](https://apod.nasa.gov/apod/image/2401/OrionNebula_HubbleSerrano_960.jpg)

---

## ✨ Features

| Page | Description |
|---|---|
| **Home** | Animated nebula hero, live ticker, NASA APOD preview, stats |
| **Missions** | All active/planned NASA missions with progress bars |
| **Planets** | Interactive planet cards with detail modals |
| **Solar System 3D** | Real-time Three.js orbit simulation with controls |
| **ISS Tracker** | Live ISS position on world map, updates every 5s |
| **APOD Gallery** | NASA Astronomy Picture of the Day masonry gallery |

---

## 🛠 Tech Stack

- **Next.js 14** — App Router, TypeScript
- **Framer Motion** — Page transitions, scroll animations, spring physics
- **Three.js + React Three Fiber** — 3D solar system simulation
- **@react-three/drei** — OrbitControls, Stars, helpers
- **Tailwind CSS** — Utility styling
- **NASA Open APIs** — APOD, Near Earth Objects
- **wheretheiss.at API** — Real-time ISS coordinates

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/satenVm/galaxy.git
cd galaxy
npm install
```

### 2. Get Your Free NASA API Key

Visit **[api.nasa.gov](https://api.nasa.gov)** — it's completely free, takes 30 seconds.

```bash
cp .env.local.example .env.local
# Edit .env.local and replace DEMO_KEY with your key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🚀

---

## 📁 Project Structure

```
cosmoshub/
├── app/
│   ├── layout.tsx          # Root layout — fonts, navbar, starfield, footer
│   ├── globals.css         # Design tokens, animations, utilities
│   ├── page.tsx            # Home page — hero, APOD preview, nav cards
│   ├── missions/
│   │   └── page.tsx        # NASA missions with progress tracking
│   ├── planets/
│   │   └── page.tsx        # Planet explorer with detail modals
│   ├── solar-system/
│   │   └── page.tsx        # 3D solar system (Three.js)
│   ├── iss/
│   │   └── page.tsx        # ISS real-time tracker with world map
│   └── apod/
│       └── page.tsx        # NASA APOD masonry gallery + lightbox
├── components/
│   ├── Navbar.tsx          # Animated navbar with active indicator
│   ├── StarfieldCanvas.tsx # Canvas-based twinkling starfield (fixed bg)
│   └── SolarScene.tsx      # React Three Fiber 3D solar system scene
├── lib/
│   └── nasa.ts             # NASA API utils, planet data, mission data
├── .env.local.example      # Environment variables template
└── README.md
```

---

## 🎨 Design System

### Color Palette

```css
--cyan:   #00CFFF   /* Primary accent — UI elements, links */
--gold:   #FFD700   /* Secondary accent — highlights, CTAs */
--purple: #7B2FBE   /* Tertiary — special status badges */
--dark:   #020510   /* Background base */
--dark2:  #060B1A   /* Section backgrounds */
--dark3:  #0A1128   /* Card backgrounds */
--muted:  #7A8BA8   /* Secondary text */
```

### Typography

- **Orbitron** — Display headings, logo, labels (Google Fonts)
- **Space Mono** — Body text, data values (Google Fonts)

### Animation Principles

- Framer Motion `whileInView` for scroll-triggered reveals
- Canvas-based nebula background (requestAnimationFrame)
- CSS `animate-float` for planet hover states
- Spring physics for modal transitions (`type: 'spring'`)

---

## 🌍 APIs Used

### NASA APOD
```
GET https://api.nasa.gov/planetary/apod?api_key=YOUR_KEY
GET https://api.nasa.gov/planetary/apod?api_key=YOUR_KEY&count=9
```

### ISS Position (no key needed)
```
GET https://api.wheretheiss.at/v1/satellites/25544
```

### NASA Near Earth Objects
```
GET https://api.nasa.gov/neo/rest/v1/feed?start_date=YYYY-MM-DD&api_key=YOUR_KEY
```

**Rate limits with DEMO_KEY:** 30 requests/hour, 50/day  
**With your free key:** 1,000 requests/hour

---

## 🔧 Customization

### Add Your NASA Key

```bash
# .env.local
NEXT_PUBLIC_NASA_API_KEY=your_actual_key_here
```

### Adjust Solar System Speed

The `SolarSystemPage` speed slider goes from `0.1x` to `5x`.  
Planet orbital speeds are based on real relative ratios (Earth = 1.00).

### Add More Missions

Edit `lib/nasa.ts` — add entries to the `MISSIONS` array:

```typescript
{
  id: 'my-mission',
  name: 'Mission Name',
  status: 'active' | 'planned' | 'enroute',
  target: 'Destination',
  launched: 'Date',
  agency: 'NASA',
  progress: 50,        // 0–100
  description: '...',
  highlights: ['Highlight 1', 'Highlight 2'],
}
```

---

## 📦 Deploy to Vercel

```bash
npm run build          # Verify build passes
vercel --prod          # Deploy
```

Or connect your GitHub repo at **[vercel.com](https://vercel.com)** for automatic deploys.

Remember to add `NEXT_PUBLIC_NASA_API_KEY` in Vercel's Environment Variables settings.

---

## 🔮 Planned Features

- [ ] Mars Weather API integration (InSight lander data)
- [ ] Asteroid belt visualization in 3D scene
- [ ] NASA Image & Video Library search
- [ ] Perseverance/Curiosity rover photos feed
- [ ] Push notifications for ISS overhead passes

---

## 📝 License

MIT — Built by Saten · Powered by NASA Open Data
