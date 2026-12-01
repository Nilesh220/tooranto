# Tooranto — Coming Soon website

Next.js (App Router) site for **tooranto.com**, launching in Patna.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Node 20.9 or newer. No other services are needed to run it.

## Pages

| Route | What it is |
|---|---|
| `/` | Coming-soon page: live 3D Patna hero (Golghar, the Ganga, Gandhi Maidan, moving bikes/autos/cabs and a ride drawing itself), offer band, 3D vehicle showroom, scroll-driven phone demo, offers, Women Captains with the same city at night, localities marquee, captains, FAQ, leadership & contact, CTA |
| `/brand` | Brand guidelines: logo, colour, typography, tagline, voice, UI elements, downloadable logo files |
| `/api/waitlist` | Receives waitlist sign-ups (POST `{ phone, role }`) |

## Things to change before going live

1. **Launch date**: `lib/site.ts` → `launchDate`. Currently set to 1 Apr 2027, 9:00 AM IST. Set it to `null` to hide the countdown.
2. **Where sign-ups go (Supabase)**: `/api/waitlist` is connected to the Tooranto Supabase project (`cpqwygnbiqrchwehctoq.supabase.co`). If you run `supabase_waitlist.sql` in the Supabase SQL Editor, sign-ups save to `public.waitlist`; otherwise they save directly to `public.riders` (riders) and `public.captains` (captains). You can also set `WAITLIST_WEBHOOK_URL` in `.env.local` / Vercel for an extra webhook.
3. **Contact email**: `lib/site.ts` → `email` (currently admin@tooranto.com) and `team` contacts.

### Saving sign-ups to a Google Sheet (free, 5 minutes)

1. Create a Google Sheet with columns: `createdAt, phone, role, city, source`.
2. Extensions → Apps Script, paste:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([d.createdAt, d.phone, d.role, d.city, d.source]);
  return ContentService.createTextOutput("ok");
}
```

3. Deploy → New deployment → Web app → Execute as *Me*, access *Anyone*. Copy the URL.
4. Put that URL in `WAITLIST_WEBHOOK_URL` (locally in `.env.local`, on Vercel under Project → Settings → Environment Variables).

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. Import it at vercel.com → New Project. No settings needed.
3. Add `WAITLIST_WEBHOOK_URL` in Environment Variables.
4. Add your domain `tooranto.com` under Project → Domains and update the DNS records Vercel shows.

## Design system

- **Font**: Archivo (variable, loaded by `next/font`). Width 125 + Black Italic for headlines, normal width for reading. Noto Sans Devanagari for Hindi.
- **Colours**: tokens at the top of `app/globals.css`. Tooranto Blue `#1789E1`, Signal Orange `#F36523`, Night Navy `#0B1A2E`, Sky `#F2F7FD`.
- Full rules in `BRAND.md` and on the `/brand` page.

## 3D and motion

The 3D is hand-built with three.js (no models to download, no add-ons). All of it lives in `lib/scene3d.ts`.

- `createCity()`: the low-poly Patna diorama. Day for the hero, `night: true` for Women Captains (lit windows, street lights, headlights). Traffic loops the roads; the orange route draws itself and a captain rides it. HTML labels follow 3D points.
- `createShowroom()`: the turntable in Services. Bike, auto, cab, parcel, plane and the Women Captains scooter, all built from primitives. Drag to spin.
- three.js is loaded only in the browser, after the page is interactive (`import()` inside `useEffect`), so it doesn't slow the first paint.
- Each scene pauses when it scrolls off screen, caps pixel ratio at 2, and shows one still frame for people with reduced motion turned on.
- Other motion is CSS: reveal on scroll, the phone demo (`components/PhoneDemo.tsx`), marquee, ring and meter fills.

To change the city (buildings, routes, colours, the Golghar), edit `lib/scene3d.ts`. The `C` palette at the top controls every colour.

## Project structure

```
app/
  layout.tsx          fonts, SEO metadata, JSON-LD
  page.tsx            home page
  brand/page.tsx      brand guidelines
  api/waitlist/       sign-up endpoint
  globals.css         all styles and tokens
  icon.png, apple-icon.png, opengraph-image.png, twitter-image.png
  robots.ts, sitemap.ts, manifest.ts
components/           UI pieces
lib/site.ts           site settings and brand colours
lib/scene3d.ts        3D city and vehicle showroom (three.js)
public/brand/         logo files
```
