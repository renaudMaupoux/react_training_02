# React Training 02 - Node API + Postgres

Ce projet utilise:
- Un frontend React/Vite
- Une API Node/Express sur le port 3001
- Une base Postgres dockerisee (port hote 5433)

## Prerequis

- Node.js 20+
- Docker + Docker Compose

## Installation

```bash
npm install
cp .env.example .env
```

## Demarrage rapide

1. Lancer Postgres:

```bash
npm run db:up
```

2. Lancer API + frontend:

```bash
npm run dev
```

## Scripts utiles

- `npm run dev`: lance le serveur Node et Vite en parallele
- `npm run dev:server`: lance seulement l'API Node
- `npm run dev:client`: lance seulement Vite
- `npm run db:up`: demarre Postgres
- `npm run db:down`: arrete les containers
- `npm run db:reset`: reinitialise le volume Postgres
- `npm run db:logs`: affiche les logs Postgres

## API disponible

- `GET /health`
- `GET /assignments`
- `POST /assignments`
- `PATCH /assignments/:id/toggle`

## Base de donnees

Le schema et les donnees initiales sont charges automatiquement via:

- `server/init.sql`
