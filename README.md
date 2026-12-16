# Harvest Crew Scheduler

Mobile-first demo for assigning a 25-person farm crew to harvest machines.
Built with Next.js, TypeScript, and Tailwind. No login, no backend.

Seed data comes from the Schafer Harvest July 2026 calendar. Edits persist in
`localStorage`. Use **Reset demo** to restore sample data.

## Screens

- **Board** — day or week view of machines and operators; empty slots in red
- **Assign** — tap a slot; only available + cleared people can be assigned
- **Crew** — clearances and days off (tap a day to toggle)
- **My Schedule** — pick a worker and see only their shifts

## Run locally

```bash
nvm use 20   # or Node 20+
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

```bash
npm i -g vercel
vercel
```

Or connect this repo in the Vercel dashboard. Build command: `npm run build`.
Output: Next.js default.

## Install on phone

Open the deployed URL in Safari/Chrome → Share / menu → **Add to Home Screen**.
Manifest and icons are included for standalone display.
