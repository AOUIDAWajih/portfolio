# Wajih Aouida — Portfolio

Personal portfolio of **Wajih Aouida**, Data Scientist & AI/ML Engineer based in Paris.
Bilingual (English / Français), with 3D scenes and animated loaders.

**Live site:** https://aouidawajih-portfolio.vercel.app/

## Features

- Bilingual interface (EN / FR) with a language switch; the choice is remembered.
- Sections: hero, about, skills, projects, experience, certifications, GitHub activity, contact.
- 3D and animation: Three.js scenes, GSAP / Framer Motion transitions, Pokéball and Sharingan loaders, interactive DevPass card, command-palette terminal.
- GitHub activity: live contribution calendar and repository stats, with a bundled fallback when the API is unreachable.
- Contact form with client-side validation and a spam honeypot.
- SEO: metadata, Open Graph image, sitemap, JSON-LD, `llms.txt`.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · GSAP · Framer Motion · Three.js · Vercel

## Getting started

Requirements: Node.js 20+ (22 recommended).

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Form validation tests |

### Environment variables (all optional)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ID` | Send the contact form through Formspree. Without it, the form uses FormSubmit. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token. |

No secret is required to run the site. Never commit `.env.local`.

## Editing the content

- `src/lib/site.ts` — name, role, description, social links, site URL.
- `src/lib/data.ts` — profile, skills, projects, experience, certifications (English).
- `src/lib/data.fr.ts` — French translations of the data above.
- `src/components/sections/Projects.tsx` — detailed project cards.
- `public/` — images and `llms.txt`.

## Project structure

```
src/app/          pages, metadata, sitemap, Open Graph image
src/components/   sections, layout, UI and 3D components
src/lib/          data, i18n, helpers
tests/            validation tests
```

## Deployment

Deployed on Vercel; every push to `main` triggers a new production build.

## Français

Portfolio bilingue de Wajih Aouida, data scientist et ingénieur IA/ML (Paris). Le code se lance avec `npm install` puis `npm run dev`. Les textes se modifient dans `src/lib/data.ts` (anglais) et `src/lib/data.fr.ts` (français).

## Credits

The design and the base code come from the open-source portfolio of Aditya Singh Rajput, reused with his permission. All content (texts, projects, links, photos) belongs to Wajih Aouida and has been rewritten for this portfolio.

## License

[MIT](LICENSE) © 2026 Wajih Aouida. The photos and personal content are not covered by the license: please do not reuse them.
