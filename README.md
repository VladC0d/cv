# Vlad-Ioan Codreanu: CV

Personal CV site built with React (Create React App). Live at https://vladc0d.github.io/cv

- **On screen:** a single scrolling landing page animated with GSAP (ScrollTrigger + ScrollSmoother): a short statement over a background photo, the journey and the skills as swipeable iPhone-Smart-Stack-style decks (swipe left and the front card tucks under the rest). Contact details open in a panel from the Contact and Get in touch buttons. Users who prefer reduced motion get a static version.
- **PDF:** the "Download PDF" button opens the print dialog; choose "Save as PDF". A separate one-page A4 layout is used for print.

## Editing the content

All text lives in [`src/data.js`](src/data.js). The landing page and the PDF are both generated from it. The photo is `public/photo.jpg` (currently a placeholder: replace the file with your own, same name). Animations are in [`src/motion.js`](src/motion.js), sections in `src/sections/`.

## Scripts

```bash
npm start        # dev server on http://localhost:3000
npm test         # run tests
npm run build    # production build into build/
npm run deploy   # build and publish to GitHub Pages (gh-pages branch)
```
