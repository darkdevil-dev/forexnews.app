# Forex News

The website for Forex News: Economic Calendar (forexnews.app). It has a landing page for the Android app, an About page, an economic calendar page, free tools (position size calculator, risk to reward calculator, live forex market hours map), a forex glossary of 66 terms, a forex FAQ with 35 short answers, a blog with eight how-to guides, explainers and comparisons, legal pages (Privacy Policy, Terms of Service, Risk Disclaimer, Refund Policy, Delete account and data), a contact page, and an auto-scrolling row of directory badges in the footer.

Built with [Arc Studio](https://studio.arc.io)

## Tech stack

React, Vite, TypeScript, Tailwind CSS, React Router, Framer Motion, lucide-react.

## Development

Prerequisites: [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Scripts:

- `bun run build` builds the site, then writes one static HTML file per page (title, description, canonical, Open Graph, structured data and crawlable text), `sitemap.xml` and `robots.txt`.
- When you edit a blog post's text, set its `updated` date in `src/content/blog/<slug>.ts` so search engines see a fresh modified date.
- `bun run indexnow` tells Bing and other IndexNow engines about every URL in the sitemap (run it after a deploy).
- `bun run seo:pages` regenerates `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt` and `public/llms-full.txt`.
- `bun run badges:sync` re-fetches the directory badges from forexnews.app into `src/content/badges.ts`.
- `bun run check` runs lint and typecheck.

Content lives in `src/content/`: blog posts in `blog/`, legal pages in `legal/`, badges in `badges.ts`. Site details (domain, support email, X and Google Play links) are in `src/lib/site.ts`.

### Logo, icons and SEO files

Logos are in `public/images/` (`logo-white.png`, `logo-black.png`). Favicons and app icons (`favicon.ico`, `favicon.svg`, 16 and 32 pixel PNGs, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), `manifest.webmanifest` and the social preview `og-image.png` are in `public/`. `sitemap.xml`, `robots.txt`, `llms.txt` and `llms-full.txt` are generated from the site content by `bun run seo:pages`.

### Deploy to Vercel

1. Push the repo to GitHub and import it at vercel.com/new.
2. Leave the detected settings. `vercel.json` sets the install command (`bun install`), build command (`bun run build`), output folder (`dist`), trailing slashes and the single page app rewrite.
3. Add the environment variable `VITE_WEB3FORMS_ACCESS_KEY` (Settings, Environment Variables) so the contact and delete account forms can send.
4. Deploy, then add the `forexnews.app` domain in Project Settings, Domains.

### Download the source code

In Arc Studio, open the **Code** panel and choose **Download Code** to get the whole project as a zip. Unzip it, then run `bun install` and `bun run dev`. Deploy the output of `bun run build` (the `dist/` folder) to any static host.

### Environment variables

- `VITE_WEB3FORMS_ACCESS_KEY`: Web3Forms access key used by the contact form and the delete account form. This key is public by design (it is sent from the browser and only lets people submit to your inbox). Get one at web3forms.com. Without it the forms show an error and point visitors to the support email.
