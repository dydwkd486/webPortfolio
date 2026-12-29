# AGENTS.md

## Project Mission
- Build a GitHub Pages-friendly web portfolio aimed at a frontend/design-minded application to Danggeun Market.
- Keep the experience friendly, optimistic, and practical rather than corporate or overly glossy.
- Treat this repository as a static site first: no mandatory build step, simple file structure, easy to publish.

## Working Order
1. Update the visual and content system directly in `index.html` when making major UI changes.
2. Keep shared behavior in `styles/main.css` and `scripts/*.js`.
3. Prefer small, reviewable iterations over parallel page variants.

## Design Direction
- Mood: a web developer's desk, drawn flat and round. Friendly and precise, never glossy.
- Palette: navy `#1b2932`, teal `#02444b`, light `#efedef`, button `#f1f3f4`. Section grounds repeat these three.
- Cyan `#67e8f9` appears only inside illustrations and the text selection. Keep text and buttons neutral.
- Illustrations are flat 2D SVG using the palette and tints between its colors. No photos, 3D, or orange/wood tones.
- Round everything: pill buttons, 24-36px card corners, circular marks.
- Type: Host Grotesk + NanumSquareRound for headings, IBM Plex Mono + NanumSquareRound for body.
- Mask other people's names in every product screenshot before adding it to `res/`.

## Content Rules
- Write Korean-first copy unless the user asks otherwise.
- Keep claims grounded in actual work or easily editable placeholders.
- Prefer concise story-driven sections over dense resume dumps.

## Frontend Guardrails
- Mobile-first, responsive, and static-hosting safe.
- Use progressive enhancement with plain HTML/CSS/JS.
- Keep interactions lightweight: reveal-on-scroll, hover feedback, simple nav behavior.
- Centralize editable portfolio content in `scripts/site-content.js`.

## File Map
- `index.html`: main public portfolio page.
- `styles/main.css`: shared design tokens and component styles.
- `scripts/site-content.js`: editable portfolio data.
- `scripts/illustrations.js`: SVG drawings for the work section, keyed by `project.art`.
- `scripts/main.js`: shared page rendering and interactions.

## Definition of Done
- Main page works when opened directly or from GitHub Pages.
- No broken placeholder structure, empty sections, or inaccessible contrast issues.
