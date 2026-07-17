# 🍕 GrubVote

**Stop arguing about where to eat.**

A free web app that helps groups of friends decide on a restaurant. Create a meal, share a link, everyone votes — and we'll find the match.

## Quick Start

### 1. Set up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the schema from `supabase/schema.sql`
4. Copy your project URL and anon key from Settings → API

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## How It Works

1. **Create a meal** — Enter a name, date, time, and area
2. **Share the link** — Send the unique meal link to your friends
3. **Everyone votes** — Each person picks cuisines, dietary needs, and price range
4. **See matches** — The app finds restaurants that work for everyone
5. **Book a table** — Click through to Google Maps to find and book

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Supabase** (PostgreSQL database)
- **Vercel** (deployment)

## Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add your environment variables in Vercel's project settings.

## License

MIT
