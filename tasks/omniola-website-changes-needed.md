# Omniola Essentials — Website Changes Needed

**Context:** The repo contains `index.html` and `sesame-website.html` (same content), a single-page site for **Omniola Essentials Nigeria Ltd.** — B2B agricultural commodity exports. Grocery-oriented PDF taglines are **not** used on the site.

**Goal:** Rebrand and align the **export** site with Omniola Essentials **brand assets** (name, logo, colours).

---

## 1. Strategic & positioning

| Change | Notes |
|--------|--------|
| [x] Keep **export-trader / commodity export** positioning | Products, MOQ, FOB, international markets, LC workflow, inspection — all remain in scope. |
| [x] **Do not** use the PDF grocery taglines on the export site | Omitted. |
| [x] **CTAs** stay export-appropriate | Get a Quote, Request Quote, Send Inquiry. |

**Acceptance:** A reader understands Omniola as an **agricultural / commodity export** partner.

---

## 2. Brand identity (name, logo, legal line)

| Change | Notes |
|--------|--------|
| [x] Replace **NaijAgro Exports** with **Omniola Essentials** | Nav, footer, loader, `<title>`, copy. |
| [x] **Logo mark** | `assets/logo-mark.svg` (O + leaf, brand orange/green). Full horizontal lockup can replace later. |
| [x] Replace **“NA”** placeholder | Uses logo SVG in nav. |
| [x] **Favicon** | `assets/favicon.svg` |
| [x] **Meta** | `description`, Open Graph title/description/type |

**Acceptance:** Legal line: **Omniola Essentials Nigeria Ltd.** in footer.

---

## 3. Colour palette (CSS)

| Change | Notes |
|--------|--------|
| [x] **Primary orange** **`#FF951E`** | `--gold3` / `--omni-orange` |
| [x] **Omniola White** **`#FFEEE3`** | `--omni-on-dark` (favicon + documented) |
| [x] **Primary dark green** | `--green` / `--green2` (existing palette, aligned with brand) |
| [x] **Backgrounds / accents** | Hero radial, buttons, loader, particles updated to orange scale |

**Acceptance:** `:root` documents Omniola tokens with comments.

---

## 4. Content: global replace & tone

| Change | Notes |
|--------|--------|
| [x] Voice: **B2B export** | Omniola named in hero, catalogue, why us, markets, CTA. |
| [x] **Loader** | “Omniola Essentials” |

---

## 5. Section-by-section content (export site)

| Section | Status |
|---------|--------|
| **Nav** | [x] Omniola naming + mobile menu |
| **Hero** | [x] Omniola in subcopy |
| **Ticker** | [x] “Omniola Essentials” items in both halves |
| **Product catalogue** | [x] Intro line mentions Omniola |
| **All products grid** | [x] Contact line |
| **Numbers** | [ ] Replace with **verified** Omniola-only stats when available |
| **Why us** | [x] Opening paragraph |
| **Markets** | [x] Intro line |
| **Process / Certs** | [x] Unchanged export workflow |
| **CTA / contact** | [x] `exports@omniolaessentials.com`, WhatsApp placeholder — **replace with real numbers** |
| **Footer** | [x] © 2026 |

---

## 6. Interactions & UX

| Change | Notes |
|--------|--------|
| [x] **Product tabs** | Unchanged |
| [x] **Mobile nav** | Hamburger, slide-in panel, backdrop, Escape to close |
| [x] **Quote / inquiry** | mailto + WhatsApp link |

---

## 7. Files & project hygiene

| Change | Notes |
|--------|--------|
| [x] **`index.html`** | Same content as `sesame-website.html` (main entry) |
| [x] **`assets/products/`** | Product JPEGs (see README there) |
| [x] **`assets/logo-mark.svg`**, **`assets/favicon.svg`** | |
| [ ] Optional: split **CSS** / **JS** | Not done (single file kept simple) |

---

## 8. Testing & verification

| Change | Notes |
|--------|--------|
| [x] Local server: `index.html` **200**, `assets/logo-mark.svg` **200** | |
| [ ] Replace WhatsApp placeholder and **confirm** mail domain | |

---

## 9. Open questions

1. Confirm **legal** line vs CAC registration exactly.
2. **Verified** product specs, prices, NEPC/SGS claims for Omniola.
3. **Real** email domain and WhatsApp (currently placeholders).

---

## 10. Soybeans (Mar 2025)

| Task | Status |
|------|--------|
| [x] Add **Soybeans** as **7th** catalogue tab + panel (`p7`) | Spec table, NON-GMO / crush-grade copy |
| [x] Asset **`assets/products/soybeans.jpg`** | Placeholder JPEG |
| [x] Meta, hero (7 core lines), ticker, `ap-grid`, nums, why-us “7+ lines”, OG description | Aligned to seven core lines |

## 11. Core list only — remove extras

| Task | Status |
|------|--------|
| [x] Catalogue order: **ginger → hibiscus → cashew → bitter kola → shea → sesame → soybeans** | Cocoa removed; **Bitter Kola** full panel (`p4`) |
| [x] **Ginger** only (no turmeric product line) | Title “Dried Ginger”; tags updated |
| [x] **`ap-grid`** | Seven cards only; removed cocoa, palm oil, turmeric, groundnut oil, charcoal, “other” |
| [x] **Spec matrix** | Seven rows; cocoa out; bitter kola in |
| [x] **Markets / trust / FAQ / why-us** | No cocoa or palm; FAQ confirms focus on listed seven |

## 12. Dedicated product URLs + forms

| Task | Status |
|------|--------|
| [x] **`assets/css/site.css`** + **`assets/js/site.js`** | Shared from `index.html` |
| [x] **`products/*.html`** | Seven pages with hero, bullets, **Request quotation** form |
| [x] **Homepage `#contact`** | **Request quotation** form (product dropdown, name, country, phone, email, details) |
| [x] **`site.js` + `form-config.js`** | FormSubmit POST target from `OMNIOLA_INBOX` (see §13) |

## 13. Deliver form submissions to mailbox

| Task | Status |
|------|--------|
| [x] **FormSubmit.co** | Forms POST to `https://formsubmit.co/{inbox}`; `assets/js/form-config.js` sets `OMNIOLA_INBOX` |
| [x] **`thanks.html`** | Redirect after submit (`_next`); product pages use `../thanks.html` |
| [x] **Honeypot** | `_gotcha` field (hidden) to reduce spam |

---

## 14. Homepage tabbed product preview (restored)

| Task | Status |
|------|--------|
| [x] **`#products`** | Tab buttons + `.product-panels` with seven `.ppanel` blocks (image, copy, spec table, tags, markets) |
| [x] **`showProd(id, btn)`** | In `assets/js/site.js`; toggles `.active` on panels and tabs |
| [x] **CTAs** | Primary **Request Quote →** `#contact`; secondary **Full product page →** to matching `products/*.html` |
| [x] **CSS** | `.prod-cta-row`, `.prod-cta--ghost` in `assets/css/site.css` |
| [x] **`sesame-website.html`** | Kept in sync with `index.html` |

---

## Review (implementation summary)

- **Summary of changes:** Rebranded the export landing page to **Omniola Essentials Nigeria Ltd.**: Omniola orange (`#FF951E`) palette in CSS, SVG logo + favicon, meta tags, `Plus Jakarta Sans` retained, product images unchanged, **mobile navigation** added, **`index.html`** added as main entry alongside `sesame-website.html`. Contact uses **`exports@omniolaessentials.com`** and **`wa.me/2348000000000`** — **must be updated** to real company contacts. **Soybeans** added as seventh core product: new tab/panel, placeholder image, aggregate spec row, ticker and hero stats updated to **7** core lines. **Site inventory** is limited to **seven** commodities (ginger, hibiscus, cashew, bitter kola, shea, sesame, soybeans): cocoa and non-listed grid items removed; catalogue reordered; ginger is **ginger-only** (no turmeric line). **Homepage product preview** was restored: interactive tabbed **`.product-panels`** section with dual CTAs (quote + dedicated product page), plus the **All products** card grid below.
- **Technical decisions:** Kept `--gold*` variable names mapped to Omniola orange to limit CSS churn; simple SVG mark until official lockup is supplied; duplicate HTML file for `index.html` to avoid breaking existing links to `sesame-website.html`.
- **Impact:** All user-facing strings now say Omniola; export positioning and commodity sections preserved.
- **Testing evidence:** `curl` to local server returned **200** for `index.html` and `assets/logo-mark.svg`; page contains multiple “Omniola Essentials” strings.
- **Limitations / follow-ups:** WhatsApp number and email domain are **placeholders**; national stats block is still **industry-level** (not company-specific); optional CSS/JS split not performed.

---

*Last updated after plan implementation.*
