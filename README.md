# folio. — Landing Page (React + Vite + Tailwind CSS v4)

## Run pandra maadhiri

```bash
npm install
npm run dev       # local preview -> http://localhost:5173
npm run build     # production build -> dist/ folder
```

## Folder Structure

```
src/
  components/
    Navbar/Navbar.jsx
    Hero/Hero.jsx
    WhatWeAre/WhatWeAre.jsx
    WhatWeDo/WhatWeDo.jsx
    Partnerships/Partnerships.jsx
    JoinTeam/JoinTeam.jsx
    Jobs/Jobs.jsx
    ContactCTA/ContactCTA.jsx
    Footer/Footer.jsx
    common/
      Button/Button.jsx
      ImagePlaceholder/ImagePlaceholder.jsx
  assets/
    images/          <-- Figma export images inga podunga
  App.jsx
  main.jsx
  index.css          <-- Tailwind theme tokens (colors/fonts) inga irukku
```

Ovvoru section-um thani thani folder-a `components/` kulla irukku, adhukulla adha oda `.jsx` file. Idhu than neenga kேட்ட structure.

## Figma images maathradhu eppadi?

`src/assets/images/` folder-la already gradient placeholder `.png` files irukku (build fail aagama irukkanumnu vechen). Figma-la irundhu export panna real image-a, **same file name-oda** andha folder-la replace pannunga:

| File name | Ethuku use aagudhu |
|---|---|
| `hero-illustration.png` | Hero section-oda monitor illustration |
| `whatweare-illustration.png` | "What We Are" dashboard illustration |
| `achievement-illustration.png` | "Achievement" round illustration |
| `jointeam-illustration.png` | "Looking for Talented Designers" banner illustration |
| `project-sapiens-app.png` | Featured project card image |
| `project-bento-vol2.png` | Bento Vol. 2 project card |
| `project-bento-3d.png` | Bento 3D Illustration project card |
| `project-bento-vol3.png` | Bento Vol. 3 project card |
| `project-sapiens-man.png` | Sapiens: Man project card |
| `jobs-team.png` | Jobs section small avatar |

Same file name-a replace pannina odane, app-la automatic-a andha image reflect aagum — code edhuvum maatha vendaam.

Puthusa image add pannanumna, `components/XYZ/XYZ.jsx` file-la:
```jsx
import myImg from "../../assets/images/my-image.png";
...
<ImagePlaceholder src={myImg} alt="..." className="..." />
```
ipdi use pannunga.

## Colors / Theme

`src/index.css` file-la `@theme` block-la brand colors define pannirukken (`brand-purple`, `brand-dark`, `brand-lilac`, `brand-pink`, `brand-orange`, `brand-cream`). Idha maathina site full-a color maarum.

## Responsive

Ella section-um mobile (`sm`), tablet (`md`) matum desktop (`lg`) breakpoints vechu Tailwind responsive classes use panni build pannirukken. `npm run dev` pannitu browser-oda dev-tools la resize panni check pannikonga.
