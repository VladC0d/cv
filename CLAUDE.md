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
  - the year of the current card (`2026`, `2024–2026`; ongoing jobs show only the start year, no "–Present"), centred above the stack on phones, left column on desktop; only this text morphs (`src/MorphText.js`). No visible section heading, kind label or extra arrows (owner removed them); the h2 is sr-only;
  - the Journey stack (6 cards, no loop; newest first: Web Designer, Feb 2026 – Present);
  - the Internships stack (Salesforce + Pentalog, no loop).
- `src/sections/Skills.js`: the "Skills" eyebrow, the heading "Toolkit", the numbers line, and the Skills stack (loops, labelled tabs).
- `src/sections/Contact.js`: the contact page card.
  - Email row with a copy button whose icon morphs into a checkmark; the box border turns green while copied.
  - WhatsApp, GitHub, Download CV.
  - "Back to CV" link.
- `src/sections/Projects.js`: kept for later. It is not rendered and not in the nav ("momentan").
- `src/MorphText.js`: text that melts into the next text (two overlaid spans blur in opposite directions, `contrast()` on their black box fuses them into one shape, 420 ms). Unchanged characters stay still. Filter + opacity via Web Animations API; needs light text on black. Reduced motion swaps at once. GSAP MorphSVG on glyph outlines was tried: crumpled mid-frames and slower.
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
  - Role: just "Tech Generalist" (site, PDF, og image, meta tags). The hero text does not mention the NAS.
  - About paragraph (`statement`, also the PDF profile) is about the person, not tech: plain words, problem solver, calm under pressure, teamwork. It must make sense for any job (e.g. hotel work), so no jargon like "tech generalist", NAS or React there.
  - Salesforce is a completed program at OSF Academy. Never write "certified".
  - Skills section: eyebrow "Skills", heading exactly "Toolkit". Not "My toolkit", nothing extra.
  - Numbers line above the Skills stack, not inside it:
    - "4 year engineering degree";
    - "+2 years in customer service work";
    - "+75 satisfied customers".
  - Skills stack order: Front-end, CRM & Salesforce, Customer & sales, AI tools, Home lab & networking, Office & IT, Languages, Outside work.
  - AI tools card: Claude, Claude Code, ChatGPT (GPT), Codex, Gemini, DeepSeek, Qwen, Ollama.
  - Years are written in full, e.g. "2021–2025", never "2021–25".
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

- Do not animate the SmartStack deck height: it re-laid out the page every frame and was the main lag on phones. Judge smoothness with CDP CPU throttling (6x), not at full speed. `SmartStack` is wrapped in `memo`.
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

- Year text morphs into the next one; it replaced a flip, which had replaced the year rail, a 3D calendar and a flip panel. "Today, back to 2019." heading removed.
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
