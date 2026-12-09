// Generates the six static HTML entry points with unique metadata.
// Run: node scripts/generate-pages.mjs   (outputs are committed)
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const SITE = 'https://www.raffiauto.com/';

const pages = [
  ['index', 'Raffi Auto Corp. | Auto Body Shop & Collision Centre in Ajax, Ontario', 'Family-owned automotive collision repair and painting for all makes and models in Ajax since 1998. Free estimates by appointment. 170 Fuller Rd., Unit 10. Call 905-683-5897.'],
  ['about', 'About Raffi Auto Corp. | Family-Owned Since 1998', 'Learn about Raffi Auto Corp., a family-owned Ajax collision repair company since 1998, offering estimates by appointment and a written lifetime warranty.'],
  ['estimates', 'Request a Collision Repair Estimate | Raffi Auto Corp. Ajax', 'Request a free collision repair estimate appointment with Raffi Auto Corp. in Ajax, Ontario. Estimates are completed by appointment.'],
  ['gallery', 'Work Gallery | Collision Repair & Refinishing | Raffi Auto Corp.', "Photos migrated from Raffi Auto Corp.'s original gallery: the auto body shop, technicians and team, and before-and-after Toyota and BMW Z3 repairs."],
  ['feedback', 'Customer Feedback | Raffi Auto Corp. Ajax Collision Centre', 'Send Raffi Auto a suggestion, praise, complaint or problem about its service. Contact details are available for a reply.'],
  ['contact', 'Contact & Directions | Raffi Auto Corp. – 170 Fuller Rd., Ajax', 'Contact Raffi Auto Corp. at 170 Fuller Rd., Unit 10, Ajax, Ontario L1S 7G8. Phone 905-683-5897, fax 905-683-6243, email raffi@raffiauto.com.'],
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AutoBodyShop',
  name: 'Raffi Auto Corp. – Automotive Collision Centre',
  alternateName: 'Raffi Auto Corp.',
  description: 'Family-owned automotive collision repair company in Ajax, Ontario since 1998. Repairs and painting for all makes and models; estimates by appointment.',
  url: SITE,
  telephone: '+1-905-683-5897',
  faxNumber: '+1-905-683-6243',
  email: 'raffi@raffiauto.com',
  foundingDate: '1998',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '170 Fuller Rd., Unit 10',
    addressLocality: 'Ajax',
    addressRegion: 'ON',
    postalCode: 'L1S 7G8',
    addressCountry: 'CA',
  },
  knowsAbout: ['Automotive collision repair', 'Auto body painting', 'Repairs for all makes and models'],
};

for (const [name, title, desc] of pages) {
  const file = name === 'index' ? '' : `${name}.html`;
  const html = `<!DOCTYPE html>
<html lang="en-CA">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#142d4b" />
    <link rel="canonical" href="${SITE}${file}" />
    <meta property="og:site_name" content="Raffi Auto Corp." />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE}${file}" />
    <meta property="og:image" content="${SITE}assets/drone/hero-poster.jpg" />
    <meta property="og:locale" content="en_CA" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Instrument+Sans:wght@400..700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>
    <script src="./assets/config.js"></script>
  </head>
  <body data-page="${name}">
    <noscript><p style="padding:2rem;font-family:sans-serif">Raffi Auto Corp. – 170 Fuller Rd., Unit 10, Ajax, ON L1S 7G8. Call 905-683-5897 or email raffi@raffiauto.com.</p></noscript>
    <div id="root"></div>
    <script type="module" src="./src/main.tsx"></script>
  </body>
</html>
`;
  writeFileSync(resolve(root, `${name}.html`), html);
}
console.log('Generated', pages.length, 'pages');
