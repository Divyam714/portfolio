# ~/divyam — Developer Portfolio

A fast, zero-lag, mobile-first personal portfolio built with **React**, **TypeScript**, **React Router v7**, and **Tailwind CSS v4** using a modular **Bento Grid** layout.

Designed to run smoothly at 60fps on any device (no heavy 3D/WebGL bloat) and statically pre-rendered for instant loads and clean **Google Search Console** indexing.

## ✨ Highlights

- **Modular Bento Grid** — Responsive CSS Grid that adapts cleanly from a 4-column desktop layout to a single-column mobile stack.
- **Dark Mode First** — Defaults to dark mode with a zero-flash class-based Light/Dark toggle persisted in `localStorage`.
- **Interactive Project Showcase** — Filterable Web Dev & ML/Data cards with dynamic, statically pre-rendered case study routes (`/projects/:slug`).
- **Swipeable Moments Gallery** — Pure CSS GPU-accelerated photo slider supporting touch gestures, keyboard navigation, and thumbnail previews.
- **Quick-Ping Contact Tile** — Live IST clock, one-click copy email, intent-based dynamic prompts, and a zero-backend form powered by Web3Forms.
- **SEO Ready** — Static HTML pre-rendering (`ssr: false`, `prerender: true`) for both the landing page and every project detail route.

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + React Router v7 |
| **Language** | TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS v4 |
| **Icons** | Lucide React |
| **Contact Form** | Web3Forms (Zero-Backend) |

## 📁 Project Structure

```text
├── app/
│   ├── components/
│   │   ├── BentoCard.tsx        # Reusable typed Bento container
│   │   ├── ContactSection.tsx   # Interactive Quick-Ping form + live IST clock
│   │   ├── MomentsSlider.tsx    # Touch & keyboard-friendly photo slider
│   │   ├── ProjectsSection.tsx  # Filterable visual project cards
│   │   └── ThemeToggle.tsx      # Dark/Light mode switcher
│   ├── data/
│   │   └── projects.ts          # Strictly typed project catalog
│   ├── routes/
│   │   ├── home.tsx             # Main Bento Grid landing page
│   │   └── project-detail.tsx   # Dynamic /projects/:slug case study page
│   ├── app.css                  # Tailwind v4 entry & dark variant config
│   ├── root.tsx                 # Outer HTML shell & global layout
│   └── routes.ts                # Route definitions
├── public/
│   └── images/                  # Optimized .webp assets (avatar, projects, moments)
└── react-router.config.ts       # Static pre-rendering configuration
```

## 🚀 Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the project root and add your [Web3Forms](https://web3forms.com/) access key:
   ```env
   VITE_WEB3FORMS_KEY=your_web3forms_access_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production (static pre-render)**
   ```bash
   npm run build
   ```

## 📄 License

MIT — feel free to take inspiration, just swap in your own content and photos.