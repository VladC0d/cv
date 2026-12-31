# CV site — project memory

Vlad Codreanu's CV: a dark, GSAP-animated React landing page published at
https://vladc0d.github.io/cv (contact page: https://vladc0d.github.io/cv/contact/).
The owner writes mostly in Romanian; answer in Romanian unless they write in English.
All content comes from the owner's Europass CV, and every change to `src/data.js` must stay true to it.

## Commands

- `npm start`: dev server.
- `CI=true npx react-scripts test --watchAll=false`: 19 Jest tests in `src/App.test.js`; keep them green.
- `npm run build`: runs `react-scripts build`, then `scripts/postbuild.js`, which copies `build/index.html` to `build/contact/index.html`. GitHub Pages has no SPA fallback, so `/cv/contact/` needs that copy.
- `npx gh-pages -d build`: deploys to the `gh-pages` branch, which Pages serves. The `homepage` is `https://vladc0d.github.io/cv`, so assets live under `/cv/`.

## Workflow the owner expects

1. Make the change and test it: run Jest, then run Playwright against the build.
2. Commit, then push to the working branch and to `main`.
3. Run `npm run build` and `npx gh-pages -d build`.
4. Open the live site with Playwright and check the change is there. Pages can take about a minute to update.
5. Send a push notification ("deploy and notify").

Local check: copy `build/` to `<scratch>/srv/cv`, serve it with `python3 -m http.server 5055`, open `http://localhost:5055/cv/`, then stop the server. Playwright and Chromium are preinstalled.

## Code map

- `src/App.js`: picks the page by pathname. `/contact/` renders `Nav page="contact"` plus `ContactPage`; anything else renders the landing page (`Landing`). A hash such as `#journey` scrolls to that section after the motion setup.
- `src/sections/Top.js`: `Nav`, `Hero`, `Story` (About, with the photo). `CONTACT_HREF` is `${PUBLIC_URL}/contact/`.
- `src/sections/Journey.js`:
  - the current year above/beside the stack (`src/FlipPanel.js`): plain text (kind, start year large, "to …"), flips vertically to the new year when the card changes. Not a literal calendar: owner wants only the flip motion;
  - the Journey stack (6 cards, no loop; newest first: Web Designer, Feb 2026 – Present);
  - the Internships stack (Salesforce + Pentalog, no loop).
- `src/sections/Skills.js`: the "Skills" eyebrow, the heading "Toolkit", the numbers line, and the Skills stack (loops, labelled tabs).
- `src/sections/Contact.js`: the contact page card.
  - Email row with a copy button whose icon morphs into a checkmark; the box border turns green while copied.
  - WhatsApp, GitHub, Download CV.
  - "Back to CV" link.
- `src/sections/Projects.js`: kept for later. It is not rendered and not in the nav ("momentan").
- `src/FlipPanel.js`: content-agnostic vertical flip (like a wall-calendar page, without the calendar look).
  - Props: `pages`, `index` + `onChange` (controlled), `renderPage` fills `.flip-slot`, `getLabel` for screen readers, `onFlipComplete`; ref API `next()`, `prev()`, `goTo(i)`.
  - Kept cheap on purpose (the 3D calendar version lagged): one layer, `perspective()` inside the transform, rotateX 0→90° around the top edge plus a fade, 360 ms, Web Animations API, no shadows or 3D context. Reverse plays backwards. No WAAPI or reduced motion: instant change.
  - On phones its own arrows are hidden (the stack arrows sit right below).
- `src/SmartStack.js`: an iPhone-style card deck.
  - Input: GSAP, pointer drag with a velocity flick (speed > 0.11 px/ms), edge friction when `loop={false}`, a multi-touch guard, trackpad deltaX, arrow keys.
  - Back cards use `hidden="until-found"` with a `beforematch` listener, so find-in-page reaches them.
- `src/motion.js`:
  - GSAP setup through `gsap.matchMedia` with the conditions `motion`, `reduce` and `fine`;
  - ScrollSmoother on fine pointers only;
  - `scrollToId`, `CV_PDF`.
- `src/data.js`: all content.
- `src/PrintCV.js`: the print layout used to make the PDF.
- `public/Vlad-Codreanu-CV.pdf`: generated from the site with Playwright `page.pdf` (A4, print media). Never call `emulateMedia({media:'screen'})` before `pdf()`: that produced a 4-page PDF. It must stay 1 page.

## Owner decisions (do not undo)

- **Page shell**
  - Tab title stays "(CV)".
  - Black background, green status dots.
  - Hero glow and light sweep stay (from the owner's animation spec).
- **Content and wording**
  - Role: "Tech Generalist · Salesforce Administrator".
  - About paragraph (`statement`, also the PDF profile) is about the person, not tech: plain words, problem solver, calm under pressure, teamwork. It must make sense for any job (e.g. hotel work), so no jargon like "tech generalist", NAS or React there.
  - Salesforce is a completed program at OSF Academy. Never write "certified".
  - Skills section: eyebrow "Skills", heading exactly "Toolkit". Not "My toolkit", nothing extra.
  - Numbers line above the Skills stack, not inside it:
    - "4 year engineering degree";
    - "+2 years in customer service work";
    - "+75 satisfied customers".
  - Skills stack order: Front-end, CRM & Salesforce, Customer & sales, AI tools, Home lab & networking, Office & IT, Languages, Outside work.
  - AI tools card: Claude, Claude Code, ChatGPT (GPT), Codex, Gemini, DeepSeek, Qwen, Ollama.
  - Years are written in full (start year large, "to 2025" / "to Present" below), never "2021–25".
  - About: photo on the right on desktop, above the text on phone.
- **Contact**
  - It is a separate page, not a pop-up or modal.
  - No phone and no LinkedIn anywhere in the contact UI. The phone number stays in the PDF only.
  - WhatsApp link is `https://wa.me/chhod`, labelled just "WhatsApp".
  - No contact section or footer at the bottom of the landing page.
- **Stacks**
  - Swipe right-to-left with fast animation.
  - Journey and Internships do not loop.
  - Skills loops and has tabs.
- **Job cards**
  - Every job has 3 points on the site (`details`) and 3 in the PDF (`points`). The Web Designer (Freelance, Feb 2026 – Present) card follows this.
- **Pentalog and Salesforce cards**
  - Each has a summary plus 3 bullets.
  - Salesforce bullets match the Pentalog bullets in style and length, about 480 characters.

## Gotchas

- ScrollSmoother blocks Playwright's own scrolling. Use `page.evaluate(() => el.click())` or `scrollIntoView` inside the page.
- Infinite CSS animations (status dot) throw on `Animation.finish()`. Wrap the call in try/catch in tests.
- jsdom lacks `scrollIntoView` and `scrollTo`. Call them optionally or avoid them in effects.
- Hover styles live in one `@media (hover: hover) and (pointer: fine)` block. Press feedback uses `:active` scale, 160 ms, `--ease-out`.
- Hero CTAs use `clearProps: 'transform'` after the intro, so CSS `:active` works.
- Network: reddit.com, osf.academy and osf.digital cannot be fetched from cloud sessions. Use search snippets instead.

## Other repos (owner's GitHub: VladC0d)

- `cv-backup`: private backup of this repo. Never touch it.
- `letea-veche` (formerly CODEX): React + Vite + Tailwind v4 site for the Letea Veche commune, deployed by GitHub Actions. Live at https://vladc0d.github.io/letea-veche/.
- `Obsidianos`: private Obsidian vault, holds the NAS notes.
- 8 old course repos are archived.
- Pending idea, not yet approved: add letea-veche to the CV (Projects, plus Vite, Tailwind and GitHub Actions under Front-end), and optionally Bankist as a learning project.

## History (latest first)

- Year rail replaced by the current year as plain text that flips vertically when the Journey card changes (a literal 3D wall calendar was tried first; it lagged and the owner wanted only the motion).
- Web Designer (Freelance, Iași, Feb 2026 – Present) added as the newest job: 3 points on the site and in the PDF; PDF print spacing tightened to keep one page.
- About text rewritten as a plain, person-first problem-solver statement (starts "A hands-on problem solver").
- Salesforce Administrator card:
  - summary plus 3 bullets drawn from the OSF Academy program description;
  - the program: 5 weeks online; Data and User Management, Automation & Customization, Reports & Dashboards, a soft skills week, mentors;
  - tags: Users & permissions, Flows, Reports & dashboards.
- Site-wide motion polish (Emil Kowalski design-engineering principles):
  - flick to swipe and edge friction on stacks;
  - press states everywhere, hover for mouse only;
  - shorter scroll reveals.
- Contact page polish: staggered entrance, press feedback, blur on the copy-to-check morph.
- Contact moved from a pop-up to its own page at `/cv/contact/`, with the postbuild copy.
- Internships stack added under Journey; Projects section hidden; contact card cleaned up.
- Earlier:
  - full rebuild as a GSAP landing page;
  - PDF generated from the site;
  - two impeccable critiques (19/32 each);
  - photo and og image;
  - "Tech Generalist" title.
