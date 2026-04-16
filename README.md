# 🌿 DermLens — AI Skin Health Analysis

A beautifully designed AI-powered skin analysis platform built with React + Three.js frontend and a simple Flask mock backend.

---

## 🎨 Design

- **Theme:** Beige · Cream · Olive Green
- **Fonts:** DM Serif Display (headings) · Cormorant Garamond · Jost (body)
- **3D:** Three.js — floating icosahedra (skin cells), DNA helix ring, particle field, mouse parallax
- **Animations:** CSS keyframes + transitions throughout — fade, float, breathe, grain overlay
- **Layout:** Editorial, asymmetric, generous whitespace

---

## 🗂️ Project Structure

```
dermlens/
├── backend/
│   ├── app.py                 ← Flask mock API (5 endpoints)
│   ├── requirements.txt
│   └── sample-images/
│       ├── o1.jpg             ← Upload this → result is o11.jpg
│       ├── o11.jpg
│       ├── o2.jpg  → o21.jpg
│       ├── o3.jpg  → o31.jpg
│       ├── o4.jpg  → o41.jpg
│       └── o5.jpg  → o51.jpg
└── frontend/
    ├── package.json
    ├── vite.config.js         ← Proxies /api and /sample-images to :5000
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── styles/global.css
        ├── store/useStore.js
        └── components/
            ├── Scene3D.jsx       ← Three.js 3D background
            ├── Navbar.jsx
            ├── Hero.jsx          ← Hero with floating UI cards
            ├── UploadZone.jsx    ← Drag & drop uploader
            ├── LoadingScreen.jsx ← Animated loading with step indicators
            ├── ResultsPage.jsx   ← Full analysis report
            └── HowItWorks.jsx    ← Dark olive steps section
```

---

## 🚀 Running the Project

You need **two terminals** — one for backend, one for frontend.

### Terminal 1 — Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
# → Running on http://localhost:5000
```

### Terminal 2 — Frontend

```bash
cd frontend
npm install
npm run dev
# → Running on http://localhost:3000
```

Then open **http://localhost:3000** in your browser.

---

## 🖼️ Image Mapping

The backend maps uploaded filenames to corresponding annotated result images:

| Upload (contains) | Result shown |
|-------------------|-------------|
| `o1` in filename  | `o11.jpg`   |
| `o2` in filename  | `o21.jpg`   |
| `o3` in filename  | `o31.jpg`   |
| `o4` in filename  | `o41.jpg`   |
| `o5` in filename  | `o51.jpg`   |
| Any other image   | Cycles through the 5 results |

The frontend also offers **5 clickable "Sample" buttons** that load the pre-made images directly — no need to have your own photo.

---

## 🧩 Key Features

| Feature | Where |
|---------|-------|
| Three.js 3D scene (floating cells + helix) | `Scene3D.jsx` |
| Mouse parallax on 3D canvas | `Scene3D.jsx` |
| Floating UI cards on hero | `Hero.jsx` |
| Film grain texture overlay | `global.css` |
| Drag & drop upload | `UploadZone.jsx` |
| Animated loading steps | `LoadingScreen.jsx` |
| IGA severity gauge | `ResultsPage.jsx` |
| Annotated vs. original toggle | `ResultsPage.jsx` |
| AM/PM skincare routine tabs | `ResultsPage.jsx` |
| Zone-by-zone status cards | `ResultsPage.jsx` |
| Dark spot coverage bar | `ResultsPage.jsx` |

---

## ⚕️ Disclaimer

DermLens is a skin health **awareness tool**, not a medical device. Results are mocked for demonstration purposes.
