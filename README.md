# Event Venue Rental System (EVRS)

A full-stack-style **React + TypeScript + Tailwind** demo for managing event venues, customer bookings, and users — with separate **admin** and **customer** areas, unified login/registration, and a floating AI assistant (OpenRouter).

**Developer:** [Raminder Jangao](https://github.com/tanjiroakainu1)

## Features

- Unified auth (customer registration; admin uses seeded credentials)
- Admin: venues CRUD, booking approve/reject, user management, profile & password
- Customer: browse venues, request rentals with date/time, track booking status
- Public home page, gray theme, particles, responsive layouts
- Optional AI chat via `VITE_OPENROUTER_API_KEY` in `.env.local`

## Quick start

```bash
npm install
npm run dev
```

Optional: add `.env.local` with your OpenRouter variables for the AI assistant.

```bash
npm run build
npm run preview
```

## Environment

Create `.env.local` (not committed — see `.gitignore`):

```env
VITE_OPENROUTER_API_KEY=your_key
VITE_OPENROUTER_MODEL=openai/gpt-4o-mini
```

## Tech stack

- [Vite](https://vitejs.dev/) · [React 19](https://react.dev/) · [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) · [React Router](https://reactrouter.com/)

## Deploy

The repo includes `vercel.json` for SPA rewrites on [Vercel](https://vercel.com/).

---

_Crafted by **Raminder Jangao**._
