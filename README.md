# Vlad-Ioan Codreanu: CV

Personal CV site built with React (Create React App). Live at https://vladc0d.github.io/cv

- **On screen:** each CV section (About, Experience, Education, Skills, Certifications, Interests, Contact) is its own panel, opened from the hamburger menu. Sections have their own URL (`#experience`, `#contact`, …).
- **PDF:** the "Download PDF" button opens the print dialog; choose "Save as PDF". A separate one-page A4 layout is used for print.

## Editing the content

All text lives in [`src/data.js`](src/data.js). The screen version and the PDF are both generated from it.

## Scripts

```bash
npm start        # dev server on http://localhost:3000
npm test         # run tests
npm run build    # production build into build/
npm run deploy   # build and publish to GitHub Pages (gh-pages branch)
```

## Animations

The section illustrations are free Lottie animations from [LottieFiles](https://lottiefiles.com/free-animations/cv) (Lottie Simple License), stored in `public/animations/` and played with `lottie-web` (`src/Lottie.js`).
