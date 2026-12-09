# Raffi Auto Corp. website

A static, mobile-friendly website for Raffi Auto Corp. – Automotive Collision Centre in Ajax, Ontario.

The visual system pairs deep navy `#142D4B`, confident BMW-inspired blue `#0877C9`, cool pale-metal surfaces `#E9EEF3`, and crisp near-white `#F8FAFC`.

## Website

The website lives in `artifacts/raffi-auto/`. It has six real HTML entry points:

- `index.html` — Home
- `about.html` — Our story
- `estimates.html` — Estimate requests
- `gallery.html` — Filterable photo gallery
- `feedback.html` — Customer feedback
- `contact.html` — Contact and location

The production website requires **no Node server, API, database, or Replit service**. Vite is a development/build tool only. Publish the contents of `artifacts/raffi-auto/dist/public/`, not the whole repository.

## Preview and build

Replit's website preview runs through its configured website workflow.

From a terminal at the repository root:

```sh
pnpm install
PORT=26109 BASE_PATH=/ pnpm --filter @workspace/raffi-auto run build
```

Production assets and navigation use relative paths, so the output can be hosted at a domain root or a GitHub Pages repository subpath.

## Push from Replit to GitHub

1. Open **Tools → Git** in the Replit editor.
2. Connect this project's repository to your intended GitHub repository. Initialize a repository first if needed.
3. Review and stage your changes, enter a commit message, and choose **Commit**, then **Push**.
4. In the GitHub repository, open **Settings → Pages** and set the source to **GitHub Actions**.
5. Open **Actions → Publish static website to GitHub Pages → Run workflow**. Subsequent pushes to `main` deploy automatically.
6. GitHub shows the actual published URL in the Pages settings and successful deployment.

The included workflow builds only the static website. It does not start the template API server or require a database. If your default branch is not `main`, update the workflow's branch filter.

## Before accepting customer submissions

All three forms intentionally start unconfigured. No message is sent until a real form handler is connected. The page provides phone/email alternatives; it must never report a successful submission just because a visitor clicked Send.

1. Create a form with a static handler such as Formspree.
2. Set the endpoint(s) in `artifacts/raffi-auto/public/assets/config.js`, replacing `YOUR_FORM_ENDPOINT`. Follow the property names and comments in that file.
3. Configure allowed domains and the recipient in the handler dashboard. Do not place private API keys in this public file.
4. For estimate attachments, choose a handler/plan supporting multipart file uploads and confirm its size/type limits. If your plan does not support uploads, disable that field or ask customers to email photos.
5. Test an estimate, contact message, and feedback submission on the final domain; verify both the confirmation shown to the customer and actual delivery to your inbox.

Submissions go to the chosen provider, not to this repository. Review its privacy and spam-protection settings before launch. Feedback submissions are not automatically published as testimonials.

## Replace demonstration assets

The 19 photos migrated from Raffi Auto's original gallery live only in the Photo Gallery's dedicated Shop Archive tab. They are styled in grayscale until hover or keyboard focus. The homepage uses only the YouTube hero and text—not archive photos. Other images still marked "Illustrative" are placeholders, not evidence of the actual premises, team, or repairs. The homepage review carousel uses only the three exact Google reviews provided for publication and links to the business profile.

Organize supplied files here:

```text
artifacts/raffi-auto/public/assets/
  logo/       current logo or approved refreshed lockup
  drone/      hero-drone.mp4, optional hero-drone.webm, poster and aerial stills
  gallery/original/  photos migrated from the original Raffi Auto gallery
```

- Replace only the remaining images marked "Illustrative" with approved business photography; update the page copy and gallery records to match.
- Add a real aerial poster before enabling the drone video. Keep each hero video **under 15 MB** and compress it for the web.
- Follow the video switch/path comments in the site's configuration/source. Missing video must leave the poster visible, not a broken player.
- Keep background video muted, looping, and inline; retain the pause control and reduced-motion poster fallback.
- `youtubeUrl` in `public/assets/config.js` controls the muted, looping homepage hero background. It uses YouTube's privacy-enhanced host; autoplay remains subject to browser policy.
- Published hours are Mon–Fri 8:00 AM–5:00 PM, Sat 9:00 AM–3:00 PM, Sun Closed; keep the contact page and footer aligned through `public/assets/config.js`.
- Use the legacy site as a source only for material the business owns or has permission to reuse.
- Keep the user-provided authorization credential verbatim. Do not publish additional unverified claims or reviews.

## Custom domain later

Do **not** add a live `CNAME` file until you control the domain and are ready to connect it.

When ready:

1. Add `artifacts/raffi-auto/public/CNAME` containing exactly:

   ```text
   www.raffiauto.com
   ```

2. Set the same custom domain in **GitHub → Settings → Pages** and follow GitHub's current DNS instructions.
3. Wait for domain verification and enable HTTPS.
4. Update any configured public site URL used for canonical links, Open Graph image URLs, or sitemap entries to the final HTTPS address, then rebuild.

Relative internal links do not need changing when you move from a repository subpath to a custom domain. A `CNAME.example` reference file is included but is deliberately not active.

## Launch checklist

- [ ] Approved logo, actual repair photos, and aerial footage installed.
- [ ] Illustrative media labels removed only where replaced with genuine photography.
- [ ] Business hours and all contact details confirmed.
- [ ] Actual customer reviews approved before publication.
- [ ] Static form endpoint(s) configured and delivery tested.
- [ ] Photo uploads supported by the chosen form handler.
- [ ] All six pages open directly on GitHub Pages.
- [ ] Final domain, social-sharing metadata, and HTTPS confirmed.

