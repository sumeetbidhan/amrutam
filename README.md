# Amrutam Ingredients Dashboard

Ayurvedic Admin Panel – Ingredients module built with React + Vite + SCSS modules. It includes ingredient listing, PDF export, add flow (initial + 5-step wizard), and detailed view with local JSON storage (no backend).

![Dashboard Screenshot](public/ss.png)

## Tech Stack
- React 18 (Vite)
- React Router 6
- SCSS Modules
- jsPDF for PDF export
- Local JSON read/write utilities (no external API)

## Project Structure
```
src/
  components/
    Sidebar/            # Persistent nav
    Topbar/             # Header
    UnderConstruction/  # Placeholder for non-implemented routes
    Ingredients/
      IngredientsList/
      IngredientCard/
      AddIngredientsInit/   # Initial form
      MultiStep/            # Step1–Step5
  pages/
    Dashboard.jsx
    Ingredients.jsx
    AddIngredients.jsx
    IngredientDetails.jsx
  data/ingredients.json      # Local data store
  utils/jsonHandler.js       # read/write helpers
public/
  ss.png                     # Dashboard screenshot
  ...icons/png assets...
```

## Routes
- `/` → Dashboard placeholder card
- `/ingredients` → List with search, sort, PDF download, pagination
- `/ingredients/add` → Initial Add Ingredients form
- `/ingredients/add/steps` → 5-step multi-step form
- `/ingredients/:id` → Ingredient details page
- All other routes → Under Construction

## Core Features
- Local JSON persistence (`src/data/ingredients.json`) with helper `readJSON` / `writeJSON`.
- Ingredients list: search, sort, client pagination, PDF export (name/description/status).
- Add flow: initial form (name/description/status/upload) then 5-step wizard (general, benefits, properties, other, overview).
- Step 5 overview aggregates all data and shows the image preview.
- Ingredient details: hero image, sections with edit/active-inactive menu.
- Responsive layouts across dashboard, list, forms, and details.

## Getting Started
```bash
npm install
npm run dev
```
Vite dev server runs at `http://localhost:5173/` by default.

## Build & Preview
```bash
npm run build
npm run preview
```

## Assets
- Icons and images live in `/public`. Primary screenshot: `public/ss.png`.
- Ingredient hero fallback mapping uses provided PNGs (khus, rakhta, giloy, swarn, bhringraj) and falls back to `image01.png`.

## Deployment
- Any static host works (Vercel, Netlify, GitHub Pages). Build output: `dist/`.
- GitHub Pages (manual example):
  ```bash
  npm run build
  git add dist && git commit -m "chore: build"
  git subtree push --prefix dist origin gh-pages
  ```
  Set `base` in `vite.config.js` if serving from a subpath.

## Contributing
- Use feature branches and PRs.
- Run `npm run build` before merging.

## Notes on Data
- `jsonHandler.js` reads/writes `src/data/ingredients.json`. In browser-only contexts it falls back to localStorage.
- For production persistence, back the JSON with an API or database; current setup is front-end only.

