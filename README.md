# Portfolio — Wajih Aouida

Portfolio de Wajih Aouida, data scientist et ingénieur IA (Paris).
Next.js 16, React 19, Tailwind, GSAP, Three.js.

## Lancer en local

```bash
npm install
cp .env.example .env.local   # puis renseigner la clé Formspree
npm run dev
```

Vérifications : `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Où modifier le contenu

- `src/lib/site.ts` : nom, rôle, description, liens, adresse du site.
- `src/lib/data.ts` : profil, compétences, projets, expériences, certifications.
- `src/components/sections/Projects.tsx` : cartes détaillées des projets.
- `public/` : images, `llms.txt`. Le CV PDF n'est pas publié (il contient un numéro de téléphone) ; les boutons « Resume » ouvrent LinkedIn.

## Crédits

Le design et le code de base viennent du portfolio d'Aditya Singh Rajput, réutilisé avec son accord. Les contenus (textes, projets, CV, liens) sont ceux de Wajih Aouida.
