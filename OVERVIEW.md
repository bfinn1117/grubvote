# Food With Friends — Web App

**Working name:** GrubVote (domain: grubvote.com — available as of July 2026)
**Status:** MVP in development
**Started:** July 2026

## What It Is

A free web tool that solves "where should we eat?" for groups of friends.

No signup required. Create a meal, share a link, everyone votes on preferences, and the app finds matching restaurants.

## Strategy

This free web app is the **top of funnel** for a future paid mobile app:
- Web app = free, no login, viral sharing via links
- Mobile app = more features, saved groups, history, accounts required
- Web app promotes the mobile app via subtle CTAs

## Core Flow

1. Creator enters: meal name, date, time, area/neighborhood
2. Gets a unique shareable link (e.g. `grubvote.com/meal/abc123`)
3. Friends open link, enter name + preferences:
   - Cuisine types (multi-select from grid)
   - Dietary restrictions
   - Price range ($-$$$$)
4. Results page shows:
   - **Top matches** — cuisines everyone agrees on
   - **Good compromises** — fits most people's needs
   - **Best alternatives** — when nothing matches perfectly
5. Each result has a "Find Restaurants" link → Google Maps search

## Tech Stack

| Layer | Tool | Cost |
|-------|------|------|
| Framework | Next.js (App Router) | Free |
| Hosting | Vercel | Free tier |
| Database | Supabase | Free tier (500MB) |
| Styling | Tailwind CSS | Free |
| Restaurant links | Google Maps search URLs | Free (no API) |
| Domain | TBD (grubvote.com recommended) | ~$10/yr |

**Total ongoing cost: ~$0-10/mo**

## Future Enhancements (Post-MVP)

- Real-time updates (Supabase subscriptions) — participants see others join live
- Optional accounts for saved groups and meal history
- Yelp Fusion API integration for richer restaurant data
- Restaurant reservation deep links (OpenTable, Resy)
- Mobile app promotion banner
- Share via text/WhatsApp/iMessage
- Voting deadline / auto-close
- "I'm flexible" option for easy-going participants
- Location-based suggestions (browser geolocation)

## Domain Options (Available July 2026)

1. **grubvote.com** ← recommended
2. platepick.com
3. tablevote.com
4. forkpoll.com
5. pickaplate.com
