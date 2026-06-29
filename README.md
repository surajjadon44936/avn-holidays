# AVN Holidays Website

Mysore-based travel agency site for **AVN Holiday Networks** — hotels, packages, car rentals, and destinations across India.

**Tagline:** Better Rates, Better Services, Better Memories.

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Set environment variable: `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
4. Deploy — no additional config required

## Project Structure

```
src/
  app/              # App Router pages & API
  components/       # UI, layout, home sections
  data/             # Typed content (CMS-ready)
  lib/              # SEO, motion, utils
  types/            # TypeScript interfaces
public/images/      # Curated photography
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, Super Saver Club, featured content |
| `/about` | Company story |
| `/hotels` | Filterable hotel grid |
| `/hotels/[slug]` | Hotel detail + enquiry |
| `/packages` | Package grid |
| `/packages/[slug]` | Package detail + itinerary placeholder |
| `/car-rentals` | Per-city car rental cards |
| `/destinations` | Destination grid |
| `/destinations/[slug]` | Destination detail |
| `/testimonials` | Guest reviews |
| `/contact` | Contact info + reps table + form |

## API

`POST /api/enquiry` — stub endpoint logging enquiries to server console. Wire to email/CRM in production.

## Images

See [IMAGES.md](./IMAGES.md) for full manifest. Re-download:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/download-images.ps1
```

## PLACEHOLDERS Checklist (Client)

- [ ] Replace **representative hotel images** with approved property photography
- [ ] Supply **destination-specific photos** for Mysore Palace, Hassan temples, Haridwar ghats
- [ ] Confirm **car rental day rates** per city (currently indicative)
- [ ] Complete **package itineraries** (day-by-day detail currently placeholder)
- [ ] Wire **enquiry form** to email (e.g. Resend, SendGrid) or CRM
- [ ] Set production `NEXT_PUBLIC_SITE_URL`
- [ ] Haridwar car rentals marked "Coming soon" — confirm availability
- [ ] Review testimonial attributions and add photos if desired
- [ ] Add Google Maps embed / exact office coordinates if needed
- [ ] Confirm Radisson Blu Plaza city (Bangalore assumed)

## Design

See [DESIGN_RATIONALE.md](./DESIGN_RATIONALE.md).

## Contact (Business)

AVN Holiday Networks · D-418, Brigade Sparkle, Vishweshwaranagar, Mysore 570 008  
Office: +91 821 4242463 · Cell: +91 90196 01010, +91 93416 63133
