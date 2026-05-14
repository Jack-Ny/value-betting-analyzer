# Value Betting Analyzer

Plateforme de Value Betting qui scrape les données de matchs, génère des fichiers d'analyse pour un prompt Quant, et expose les opportunités aux clients.

## Stack

- **Framework** : Next.js 15 (App Router) + TypeScript
- **UI** : Tailwind CSS + Shadcn/UI
- **Base de données** : PostgreSQL (Neon) + Drizzle ORM
- **Auth** : NextAuth.js
- **Scraping** : Playwright (Docker sur Oracle Cloud)
- **Hébergement** : Vercel (Hobby)

## Démarrage

```bash
npm install
cp .env.example .env  # Remplir les variables
npm run dev