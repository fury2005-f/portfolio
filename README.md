# Bharath S · Portfolio

Full-stack and machine learning developer. This is the source of my portfolio site.

## What's on it

- A spiral galaxy drawn with Three.js that stays behind the whole page
- Skills as a periodic table, with a card for each skill showing where I used it
- Four projects with results, screenshots and repository links
- A scroll-driven experience timeline
- A contact form that sends through EmailJS

## Run it

Needs Node 20.19 or newer.

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Contact form

Copy `.env.example` to `.env` and fill in the values from the EmailJS dashboard:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The template receives `from_name`, `from_email` and `message`. The values are read at build time, so set them in your hosting settings and redeploy after any change. Without them the form opens the visitor's email app instead.

## Where to edit

| What | File |
|---|---|
| Projects, experience, social links | `src/constants/index.js` |
| Skills and their descriptions | `src/wow/skillData.js` |
| Page layout and project sections | `src/wow/Site.jsx` |
| Galaxy | `src/wow/Field.jsx` |

## Built with

React, Vite, Tailwind CSS, React Three Fiber, Motion and EmailJS.

## Credits

Started from the "Olympus" portfolio template. The unused bird model in `public/models` is ["Birds"](https://sketchfab.com/3d-models/birds-b2c32bd4b78747e5b061c8348128e205) by Vladislav Laryushin, CC BY 4.0.
