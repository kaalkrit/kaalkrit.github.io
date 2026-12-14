# Roshan Raj · Kaalkrit — personal website

A plain HTML, CSS and JavaScript website with two connected identities:

- **Science — Roshan Raj** (blue accent)
- **Literature — Kaalkrit** (burgundy accent)

Both share the warm graph-paper background, compact editorial layout, navigation and footer. The website is responsive and has no framework or build step.

## Preview

Open `index.html` in a browser, or open this folder in VS Code and use Live Server.

## Files

- `index.html` — homepage
- `science.html` — scientific overview
- `research.html` — research interests, projects and selected outputs
- `literature.html` — literary overview
- `writings.html` — poetry, essays and journal placeholders
- `contact.html` — contact placeholders
- `gallery.html` — future visual archive (not in the main navigation)
- `css/main.css` — all styling and colour variables
- `js/main.js` — active switch state and footer year
- `assets/images/` — approved website images
- `documents/` — documents you explicitly choose to publish

## Important placeholders to replace

1. **CV:** the navigation currently points to `documents/ADD_PUBLIC_CV_HERE.pdf`. Add a public-facing CV PDF with that exact filename, or change the link in every HTML page to your chosen filename. The private Master CV is not included.
2. **Contact:** replace bracketed placeholders in `contact.html` with only the contact details and profiles you want public.
3. **Writing:** add descriptions, links or text to `writings.html` when you decide what to publish.
4. **Images:** put approved images in `assets/images/`; do not copy private or unpublished material here.

## Customising the appearance

Open `css/main.css`. At the top, the `:root` variables define the shared paper and text colours. The `body[data-world="science"]` rule controls the blue accent; `body[data-world="literature"]` controls the burgundy accent.

## Publishing note

Only upload this website folder and files you have approved for public access. Keep your private archive and the Master CV outside the website repository.
