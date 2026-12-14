# SafeSense AI

SafeSense AI watches for signs of impairment through the webcam and alerts an emergency contact by SMS, with a map link to your location, if you don't respond to a safety check.

## Features

- Email/password sign-up and login (Supabase Auth)
- Webcam impairment screening with an AI vision model
- Emergency contacts with a primary contact
- SMS alerts with location via Twilio
- Detection and alert history

## Tech stack

TanStack Start (React 19, SSR), TypeScript, Tailwind CSS v4, Radix UI, Supabase, Vite, Nitro.

## Local setup

```bash
npm install
cp .env.example .env   # then fill in your values
npm run dev            # http://localhost:8080
```

### Database

Create a Supabase project, then apply the SQL in `supabase/migrations/` (via the Supabase SQL editor or `supabase db push`). It creates the `profiles`, `emergency_contacts` and `detection_events` tables with row-level security.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | yes | Supabase URL for the browser |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | yes | Supabase anon/publishable key for the browser |
| `SUPABASE_URL` | yes | Supabase URL for the server |
| `SUPABASE_PUBLISHABLE_KEY` | yes | Supabase anon/publishable key for the server |
| `SUPABASE_SERVICE_ROLE_KEY` | no | Admin operations only; keep secret |
| `AI_API_KEY` | yes | Key for an OpenAI-compatible vision API |
| `AI_BASE_URL` | no | Defaults to `https://api.openai.com/v1` |
| `AI_MODEL` | no | Defaults to `gpt-4o-mini` |
| `TWILIO_ACCOUNT_SID` | for SMS | Twilio account SID |
| `TWILIO_AUTH_TOKEN` | for SMS | Twilio auth token |
| `TWILIO_PHONE_NUMBER` | for SMS | Twilio sender number (E.164) |
| `CRON_SECRET` | no | Protects scheduled endpoints |

Without Twilio settings, alerts are still recorded but no SMS is sent.

## Deploy to Vercel

1. Import this repository at [vercel.com/new](https://vercel.com/new).
2. Keep the detected settings (build command `npm run build`). The build outputs Vercel serverless functions automatically, so no `vercel.json` is needed.
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy. In Supabase, add your Vercel URL to **Authentication → URL Configuration** (Site URL and redirect URLs).

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run preview` – preview the build
- `npm run lint` – ESLint
