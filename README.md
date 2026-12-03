# Équipe 42 — La Nuit de l'Info 2026

Application web construite en une nuit, du **3 décembre 2026 16h39** au **4 décembre 2026 08h01**.
Édition spéciale : **20ᵉ anniversaire**, avec **3 sujets nationaux** au choix.

## Stack

- [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Docker (multi-stage, servi par nginx)
- GitHub Actions (CI : typecheck + build)

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
```

Autres commandes :

```bash
npm run typecheck  # vérification TypeScript
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
npm run format     # formater avec Prettier
```

## Structure

```
.
├── index.html
├── src/
│   ├── main.ts      # point d'entrée + UI
│   └── style.css    # Tailwind
├── public/          # fichiers statiques servis tels quels
├── docs/NOTES.md    # notes de pitch / making-of
├── Dockerfile       # build + image nginx
├── nginx.conf       # fallback SPA
└── .github/workflows/ci.yml
```

## Sujets nationaux 2026

1. **Le Musée des réussites de l'Humanité** (nouveau) — raconter 2006–2046.
2. **L'assistance numérique d'un explorateur en conditions extrêmes** (réédition 2018).
3. **Suivre l'activité des surfeurs** (réédition 2020).

## Règles à ne pas oublier

- Une équipe choisit **au maximum 5 défis** partenaires.
- Les défis se **greffent** sur le sujet national, ils ne le remplacent pas.
- Chaque défi a ses propres critères : lire les « éléments attendus ».
- Résultats publiés sous une semaine.

## Docker

```bash
docker build -t equipe-42 .
docker run --rm -p 8080:80 equipe-42
```

## Notes

- Ne jamais commiter `.env` (voir `.env.example`).
- Commits fréquents recommandés (défi TPS / qualité).
