# Raffi Auto Corp.

Static six-page marketing website for a family-owned automotive collision centre in Ajax, Ontario.

## Website constraints

- The website must remain static and GitHub Pages compatible, with relative internal links and assets; no backend/database dependency.
- Preserve the supplied family story and business details. Do not invent reviews, certifications, hours, or actual shop photography.
- Forms use a configurable static form handler and must never simulate successful delivery.
- Keep hero drone video files under 15 MB; retain a working poster fallback.
- Use the configured YouTube clip as a muted, looping homepage hero background, with a pause control and reduced-motion poster fallback.
- See the root README for GitHub Pages setup, form configuration, asset replacement, and custom-domain instructions.

## Run & Operate

- `artifacts/raffi-auto: web` — managed workflow for the website preview
- `PORT=26109 BASE_PATH=/ pnpm --filter @workspace/raffi-auto run build` — build the static website into `docs/`
- `pnpm run typecheck` — full typecheck across all packages
- Website output for GitHub Pages: `docs/`
- No runtime secrets or database are required for the website.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Website: React + Vite, static multi-page HTML output
- Template API and database libraries are unused by the website.

## Where things live

- `artifacts/raffi-auto/` — website source and six HTML entry points
- `artifacts/raffi-auto/public/assets/config.js` — form endpoints, optional video, uploads, hours
- `artifacts/raffi-auto/public/assets/` — replaceable logo, drone and gallery media
- `.github/workflows/github-pages.yml` — GitHub Pages publishing workflow

## Architecture decisions

- Preserve a static-only architecture; GitHub Pages serves the committed build from `main /docs` without an Actions workflow.
- Keep the 19 legacy photographs in the Photo Gallery's grayscale Shop Archive tab only. Homepage reviews must remain exact and sourced to the provided Google business profile.

## Product

Home, About, Estimates, Gallery, Feedback and Contact pages; filterable Shop Archive and accessible lightbox; configurable static forms.

## User preferences

Use the official site at `http://www.raffiauto.com/` to verify public business details. Its About Us page says the business is family-owned since 1998; its Estimates page says estimates are completed by appointment; it also states that repairs have a written lifetime warranty. Do not add unsupported history, equipment, customer counts, reviews, credentials or hours as facts. Preserve the user-provided authorization credential verbatim. When adding an external customer review, quote it exactly, include its date and link to its original source.

- Use the approved Performance Precision palette: obsidian `#0B1017`, carbon `#141C27`, canvas `#F8FAFC`, cobalt `#1D5FD1`, and gold `#F2C21A`.
- Use the official Raffi Auto Corp. logo from `artifacts/raffi-auto/public/assets/logo/`; use the shield crop in the header and the full lockup in the footer.
- Published hours are Mon–Fri 8:00 AM–5:00 PM, Sat 9:00 AM–3:00 PM, Sun Closed. The About page includes the user-provided authorization credential verbatim.

## Gotchas

Forms intentionally do not send while `YOUR_FORM_ENDPOINT` remains configured. Do not remove this safeguard or show false success states.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
