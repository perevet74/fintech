# Fincatch Mobile Bank — Landing Page Replica

A pixel-accurate, light-theme replica of the **Fincatch Mobile Bank** fintech landing page. Built with vanilla HTML, CSS, and JavaScript—no frameworks or build step.

---

## Information at a glance

| Item | Details |
|------|--------|
| **Purpose** | Static replica of [Fincatch Mobile Bank](https://escrow.webcrack.ng/fincatch/) for design reference and learning |
| **Tech** | HTML5, CSS3, vanilla JavaScript |
| **Font** | Plus Jakarta Sans (Google Fonts) |
| **Theme** | Light; teal (#86e2d1), yellow (#facc15), dark (#1a1a1a) |
| **Files** | `index.html` (structure + content), `styles.css` (layout + theme), `script.js` (tabs + mobile menu) |
| **Run** | Open `index.html` in a browser, or use `npx serve .` / Live Server |
| **Assets** | Optional images go in `assets/`; page works without them |

---

## What’s included

- **Design:** Matches the reference site (hero, Paycatch widget, features, CTA, blog, footer) with the same layout, colors, and typography.
- **Sections:**
  - Header with logo (FINCATCH MOBILE BANK), nav (Home, About, Services, Contact Us), and “Get started”.
  - Hero: two-column layout, underlined headline, “Sign me in” CTA.
  - Paycatch: three glass credit cards (left) and payment widget with Bank Transfer / Card payment tabs and invoice card (right).
  - Features: Invoicing, Bill Pay, Flow with yellow circle icons and numbered labels.
  - CTA: “No more hoops…” with teal bar chart and “I’m a small business”.
  - Audience cards, Why Fincatch, Discover, content library, WANNA TALK blog grid, footer.
- **Behavior:** Paycatch tabs switch between Bank Transfer and Card payment; mobile menu toggles; smooth scroll and focus styles.
- **Responsive:** Layout adapts for desktop, tablet, and mobile.

---

## How to run

1. Open the project folder in your editor (e.g. VS Code, Cursor).
2. **Option A — Direct open:** Double-click `index.html` or drag it into your browser.
3. **Option B — Local server (recommended):**  
   From the project root run:
   ```bash
   npx serve .
   ```
   or use VS Code “Live Server” and open the shown URL.

No install or build is required.

---

## Project structure

```
Fintech/
├── index.html      # Single-page markup and content
├── styles.css      # All layout, theme, and responsive styles
├── script.js       # Mobile menu, Paycatch tabs, optional scroll/header behavior
├── README.md       # This file
└── assets/         # Optional: add hero/paycatch/section images here
    └── .gitkeep
```

---

## Design reference

- **Original site:** [Fincatch Mobile Bank](https://escrow.webcrack.ng/fincatch/)
- **Theme:** Light. Gradients (teal → pink → yellow), white cards, teal accents, yellow CTAs, dark text and buttons.
- **Colors (CSS variables in `styles.css`):**
  - Teal: `#86e2d1` (tabs, Pay button, chart box)
  - Yellow: `#facc15` (Sign me in, Learn More)
  - Dark: `#1a1a1a` (Get started, headings, body)
- **Font:** Plus Jakarta Sans (Google Fonts), modern tech style; fallback system UI.

---

## Customization

- **Copy / links:** Edit text and `href`s directly in `index.html`.
- **Colors / spacing:** Change CSS variables and selectors in `styles.css` (see `:root` at the top).
- **Logo:** Replace the inline SVG in the `.logo-icon` span, or use an `<img>` and point `src` to a file in `assets/`.
- **Section images:** Place images in `assets/` and use them as `background-image` or `<img>` in the relevant sections.

---

## Browser support

- Modern evergreen browsers (Chrome, Firefox, Safari, Edge).
- Uses `backdrop-filter` for glass cards and header; older browsers will show solid backgrounds.

---

## License and disclaimer

This is a **static replica** for design and learning. It is not the official Fincatch product. Brand names and content are used only to replicate the reference design.
