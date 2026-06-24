# QuickBistro

Page web interactive permettant aux personnes seules de découvrir et de réserver des repas dans des restaurants locaux proposant des menus du jour abordables et sans stock. L'application est conçue pour le marché français et un budget limité.

Landing page premium (template `premium_orange`) — Next.js 15 · TypeScript · Tailwind.

## Contenu dynamique (JSON-driven)

Tout le contenu métier vit dans `generated/` — jamais en dur dans le React :

- `generated/content.generated.json` — textes (hero, features, pricing, FAQ…)
- `generated/images.generated.json` — chemins + prompts d'images
- `generated/seo.generated.json` — métadonnées SEO
- `generated/app.meta.json` — nom, slug, lien de paiement

Les composants lisent ces données via `lib/content.ts`.

## Design lock

Après validation utilisateur, `generated/build.lock.json` gèle l'UI (`app/`,
`components/`, `styles/`, config). Seuls `generated/*.json` et `public/generated/`
restent modifiables — aucun LLM ne peut réécrire le design validé.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```
