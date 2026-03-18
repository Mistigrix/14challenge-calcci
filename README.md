# CalcCI 🇨🇮

Calculatrice rétro-futuriste aux couleurs de la Côte d'Ivoire.

**Challenge 14-14-14 — Jour 6 — Mars 2026**

## Fonctionnalités

- **Mode Standard** — +, -, *, /, %, +/-
- **Mode Scientifique** — sin, cos, tan, √, x², x³, log, ln, π, e, n!, |x|, eˣ, 1/x
- **Jeu Speed Math** — Résous des calculs contre la montre (3 niveaux de difficulté, streak, vies, meilleur score)
- **Support clavier** — Chiffres, opérateurs, Enter, Backspace, Escape, %
- **Copier le résultat** — Clic sur l'écran + notification toast
- **Historique** — Liste des calculs précédents, clic pour recharger un résultat
- **Thème clair/sombre** — Toggle avec sauvegarde en localStorage
- **Responsive** — Adapté mobile et desktop
- **Effet ripple** — Animation au clic sur les touches
- **Transitions** — Animation fluide entre les onglets

## Stack

- [Nuxt 3](https://nuxt.com) + Vue 3
- TypeScript
- CSS Variables (pas de framework CSS)
- Docker ready

## Setup

```bash
nvm use 22
npm install
npm run dev
```

## Docker

```bash
docker build -t calcci .
docker run -p 3000:3000 calcci
```

## Architecture

```
app.vue                         ← Shell principal
├── components/
│   ├── layout/                 ← Header, TabBar, Footer
│   ├── calculator/             ← Display, Key, SciKey, History, Toast, Pads
│   ├── game/                   ← Speed Math
│   └── about/                  ← Infos projet
├── composables/                ← useCalculator, useGame, useKeyboard, useTheme
└── assets/css/                 ← Variables et styles globaux
```

## Crew

- **Bath Dorgeles** — Lead & Front
- **Oclin Marcel C.** — Front-end
- **Rayane Irie** — Back-end
