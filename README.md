# Dettroin Full Stack Developer Internship — Website Redesign Challenge

## Candidate & Submission Metadata
*   **Full Name:** [Your Full Name]
*   **Intern ID:** [Your Intern ID]
*   **Email Address:** [Your Email Address]
*   **GitHub Username:** [Your GitHub Username]
*   **Selected Website for Redesign:** [Pavna School Aligarh](https://pavnaschoolaligarh.com/) (Formerly Delhi Public School, Aligarh / DPS Aligarh)
*   **Live Demo Link (Vercel):** [Your Live Vercel URL]

---

## 🚀 Technologies Used
*   **Core Framework:** React 19 (TypeScript, Vite 8)
*   **Styling (CSS):** Tailwind CSS v4 (native `@theme` configurations)
*   **Animations:** Framer Motion (with `useReducedMotion` support)
*   **Iconography:** Lucide React & custom optimized SVGs
*   **Build & Deployment:** Node.js, Vercel

---

## ✨ Key Improvements Made

### 1. Modern UI/UX Design & Brand Aesthetics
*   **Editorial Typography:** Paired a timeless display serif (`Playfair Display`) for headings to represent the school's 28+ years of legacy, with a clean sans-serif (`Outfit`) for body copy and interface labels.
*   **Harmonious Color Palette:** Designed a premium, trust-oriented color palette using Deep Navy (`#0B1B3D`), Slate Blue (`#1D3557`), and a Muted Accent Green (`#2D6A4F`) to signify academic depth and holistic growth.
*   **Component Variety:** Structured content into responsive visual cards, interactive grids, and accordions to avoid visual cognitive overload.

### 2. Strict Content Preservation
*   **Zero Deletions:** Every address detail, campus location, legacy statistic, and board policy link from the official homepage has been preserved exactly.
*   **Authentic Assets:** Retained the official branding crest and multi-campus configurations. Used high-quality generic photos tagged inside the code as easily swappable assets.
*   **No Marketing Inventions:** No statistics, claims, or calendar events were invented or altered.

### 3. Responsive Web Layouts
*   **Mobile-First Grid Systems:** Styled columns and menus using Tailwind breakpoints, adapting from small mobile screens (320px) up to ultra-wide desktops (1440px+).
*   **Touch-Friendly Elements:** Minimum hit targets for buttons and links set to `44px` on mobile viewports.

### 4. Accessibility (a11y) & Best Practices
*   **Semantic HTML5:** Built using standard `<header>`, `<main>`, `<section>`, and `<footer>` layout tags.
*   **Keyboard Navigation:** All dropdown menus, accordions, and CTA buttons are tab-operable.
*   **Focus Outlines:** Outfitted focusable components with visible outlines (`ring-2 ring-accent-green`).
*   **Screen Readers:** Integrated descriptive `alt` tags and `aria-expanded`/`aria-controls` properties.
*   **Motion Accessibility:** Wrapped Framer Motion transitions with a custom `useReducedMotion` checker to instantly disable heavy slide or scale animations for users requesting static pages.

### 5. Performance Optimizations
*   **Next-Gen Media Handling:** Images are lazy-loaded below the fold and served with explicit aspect ratio wrappers to eliminate Cumulative Layout Shift (CLS).
*   **Tailwind v4 Compiler:** Styled compiling runs in under 1 second using the new PostCSS `@tailwindcss/postcss` compiler.

---

## 🛠️ Developer Setup & Deployment

### Run Locally
1.  Clone the repository:
    ```bash
    git clone https://github.com/[Your-Username]/[Your-Repo-Name].git
    cd [Your-Repo-Name]
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Launch the local Vite development server:
    ```bash
    npm run dev
    ```

### Production Build Verification
To run TypeScript compiler diagnostics and generate optimized production bundle chunks:
```bash
npm run build
```

### Vercel Deployment Instructions
1.  Push code to your GitHub repository.
2.  Import the repository on the Vercel Dashboard.
3.  Confirm framework presets: **Vite**, build command: `npm run build`, output directory: `dist`.
4.  Vercel will build and deploy the SPA automatically.
