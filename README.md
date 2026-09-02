# Zenith

The personal portfolio of **Bharath S** — a Computer Science undergraduate working across
**full-stack web development**, **REST APIs**, **cloud**, and **machine learning**.
Built with **Vite**, **React**, **Three.js**, and **TailwindCSS**.

---

## ✨ Features

- Interactive 3D hero scene powered by Three.js and React Three Fiber
- Scroll-based animations and transitions with Motion
- Project case studies with hover-to-reveal detail panels
- Education & milestones timeline
- Orbiting tech-stack showcase
- Working contact form via EmailJS

---

## 🚀 Running the Project

Install dependencies:
```bash
npm install
```

Start the dev server:
```bash
npm run dev
```

> It's `npm run dev`, not `npm start`.

---

## 🏗 Building for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure
```
zenith/
├── src/
│   ├── components/      # Reusable React components
│   ├── sections/        # Page sections (Hero, About, Projects, ...)
│   ├── constants/       # Project, timeline, and profile data
│   └── pages/           # Routed pages
├── public/              # Static assets (logos, images, models)
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🧰 Tech Stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Three.js](https://threejs.org/) via [@react-three/fiber](https://r3f.docs.pmnd.rs/) & [drei](https://github.com/pmndrs/drei)
- [Motion](https://motion.dev/) for animation
- [TailwindCSS](https://tailwindcss.com/) for styling
- [EmailJS](https://www.emailjs.com/) for the contact form

---

## 🔑 Environment Variables

The contact form expects the following (see `.env`):
```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

---

Built on the "Olympus" portfolio template, redesigned and re-themed for Zenith.
