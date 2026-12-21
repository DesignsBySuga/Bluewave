# Blue Waves Villas

Next.js 14 + Supabase. All bookings are enquiries that go to the owner on WhatsApp. There is no online payment.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. In Supabase > SQL Editor run `supabase/setup.sql` (safe to run again after every update).
4. `npm run dev`  (for real speed test use `npm run build` then `npm start`)

## Deploy (Netlify or Vercel)
- Add the SAME two variables in the host's Environment variables, then redeploy. They are read when the site is built, so a redeploy is needed after any change.
  Without them the admin login shows "Supabase is not configured".
- Optional: `NEXT_PUBLIC_SITE_URL=https://your-domain.com` so canonical links, sitemap and llms.txt use your real domain.
- The project must contain only ONE home page file: `app/(site)/page.tsx`. A stray `app/page.tsx` or `pages/` folder causes "duplicate routes" and runtime errors.

## How booking works
- Guest picks dates on a villa or room page and presses **Enquire on WhatsApp**. The details open in WhatsApp and are saved in Admin > Enquiries.
- Booked dates show red in the calendar and cannot be picked. After you confirm a stay on WhatsApp, open Admin > Enquiries and press the calendar button on that row (**Block dates**). Press it again to open the dates.
- Booking a whole villa blocks all its rooms; booking one room blocks the whole villa for those dates.
- Rooms are added in Admin > Rooms (24 hrs price, optional weekend price and 12 hrs price, photos).
- Timings and policies (check-in 2:00 PM, check-out 12:00 PM, cancellation, rules) are in `lib/data.ts`. FAQ text is in `lib/faq.ts`.

## SEO, GEO and AEO
- Page titles, descriptions, canonical links, Open Graph and Twitter cards on every page; local (geo) tags for Muttukadu, ECR.
- Structured data: LodgingBusiness + WebSite (all pages), VacationRental / HotelRoom with price and amenities, BreadcrumbList, FAQPage.
- AEO: visible FAQ on the home page, every villa/room page and `/faq`, written as direct answers.
- GEO: `/llms.txt` (live summary for ChatGPT, Claude, Perplexity, Gemini), `robots.txt` welcoming AI search crawlers, `sitemap.xml`.
- Admin is blocked from indexing.
- After deploying: add the site in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and keep the Google Business Profile address and phone identical to the site.
