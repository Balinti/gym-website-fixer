# GymFixer — After-Hours Lead Funnel Studio

Turn website visitors into booked intro sessions — even after hours. SMS-style conversation funnels, lead pipeline, ROI tracking, and 50+ templates for every gym type.

## Features

- **Funnel Studio** — 50+ gym-specific templates (CrossFit, HIIT, Yoga, MMA, PT, Bootcamp, Pilates, Boxing, Cycling)
- **Lead Simulator** — Test your funnel conversation with 10 simulated lead personas
- **Lead Pipeline** — Kanban board (New → Qualified → Booked → Showed)
- **ROI Dashboard** — Metrics, bar chart, revenue estimator
- **Playbooks** — 20 proven sales scripts for every situation
- **7-Day Challenge** — Guided launch sequence with badges and points
- **QR Code Generator** — Share your funnel anywhere
- **Anonymous-first** — Works immediately without signup

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS (custom dark theme)
- Firebase (Firestore + Auth)
- Stripe (subscriptions)
- `qrcode` (QR generation)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```bash
NEXT_PUBLIC_APP_URL=https://gym-website-fixer.vercel.app

# Stripe (optional — app works without these)
STRIPE_SECRET_KEY=sk_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PRO_PLUS_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Deployment

1. Push to GitHub (Balinti/gym-website-fixer)
2. Import to Vercel dashboard
3. Add `NEXT_PUBLIC_APP_URL` env var
4. Deploy

## Architecture

```
app/
  page.tsx              — Landing page
  app/
    layout.tsx          — Sidebar shell
    funnels/            — Funnel builder
    simulate/           — Conversation simulator
    leads/              — Kanban pipeline
    dashboard/          — Metrics & ROI
    playbooks/          — Sales scripts
    challenge/          — 7-day onboarding
    settings/           — Business config
  f/[funnelId]/         — Public funnel pages
  api/stripe/           — Stripe webhook handlers
  auth/                 — OAuth flow
  pricing/              — Pricing page
  signin/               — Auth redirect

lib/
  firebase/             — Firebase client
  localStore.ts         — Anonymous localStorage
  templates.ts          — 50+ funnel templates
  conversationEngine.ts — Bot state machine
  playbooks.ts          — 20 sales playbooks
  challengeData.ts      — 7-day challenge
  stripe.ts             — Stripe helpers

components/
  Header.tsx            — Global nav
  AuthButton.tsx        — Sign in/out
  Toast.tsx             — Notifications
  ToastProvider.tsx     — Toast context
  QRCodeDisplay.tsx     — QR generator
  SkeletonLoader.tsx    — Loading states
```
