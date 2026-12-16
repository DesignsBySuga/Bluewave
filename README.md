# Blue Waves Villas – Next.js 14 + Supabase villa site with admin

## Run
1. `npm install` (run it again after updating: the UPI QR needs the new `qrcode.react` package)
2. Your keys are in the `.env` file in this folder (format in `.env.example`). Keep `.env` out of Git.
3. **One-time database setup:** Supabase > SQL Editor > New query > paste `supabase/setup.sql` > Run.
   (The admin also shows a "One-time setup needed" screen with a Copy button if this has not been done.)
   It creates every table, the row-level-security rules, the `media` upload bucket and **6 starter villas with online photos**.
   It is safe to run again, and an older table with a different layout is only renamed (`..._old_...`), never deleted.
4. In Supabase > Authentication create the admin user (email + password).
5. `npm run dev` → site at http://localhost:3000, admin at http://localhost:3000/admin

## Admin modules
Dashboard · Villas (cards, full-page editor: details, weekday/weekend price, amenities, photos with cover/reorder, exact map, delete popup) ·
Enquiries (filters, CSV) · Reports (7/30/90 days) · Media (hero banners, videos, site images, media library) · Settings (logo, contact, map, password) · View site.

Everything on the public site comes from the admin and is read fresh from Supabase (no caching): villas, photos, prices, amenities,
maps, banners, videos, logo and contact details. A default is only used when nothing has been added.

## Validation
Names: English letters and spaces only. Mobile: 10 digits, Indian (starts 6-9). Email, links, dates, guests, prices and map links are validated on every form.

## Theme
One palette for site and admin: edit the `:root` colour numbers in `app/globals.css`.

## Booking (Book now)
1. The customer enters name, mobile, dates and guests on the villa page and presses **Book now**.
2. A pop-up asks **Family or Friends** (and **kids included?** for Family).
3. The next step shows a **UPI QR** for the exact amount (nights × price; Friday and Saturday nights use the weekend price).
   Scanning it in Google Pay / PhonePe / Paytm opens the payment screen with the amount filled in. The UPI ID is set in Admin > Settings > Payments (default `sugapriyait08-1@okhdfcbank`).
4. After paying, the customer presses **I have paid – confirm booking**. The booking is saved (Admin > Enquiries, "Booking" column) and WhatsApp opens to your number with
   "*Villa name is booked*" and every detail (name, mobile, dates, nights, guests, family/friends/kids, amount).
5. **Dates are locked** for that villa straight away. Anyone choosing overlapping dates sees a "Villa not available" pop-up, a red label under the dates, and on the villa list
   (after searching with dates) the villa is faded with a "Not available for your dates" label. Check-out day is free for the next guest to check in.
   Double booking is also blocked inside the database, so two people clicking at the same moment cannot both book.

Notes: payments are not verified automatically. Check the money in your UPI app, then set the enquiry status to **confirmed**. Setting a booking to **closed** (or deleting it) releases the dates again.
The WhatsApp message is sent from the customer's phone to your number (a normal WhatsApp link). Fully automatic server-to-WhatsApp messages need the WhatsApp Business Cloud API.
After updating, run `supabase/setup.sql` once more in the Supabase SQL Editor (it only adds the booking columns, the overlap guard and the availability function).

## Automatic payment confirmation + WhatsApp (RedBus style)
Without keys the site uses the old manual UPI QR. With the keys below, "Book now" opens a secure payment window (UPI apps, QR, cards). The moment the payment succeeds the booking is confirmed by itself, saved as **Confirmed + PAID** in Admin → Enquiries, and WhatsApp messages go to the customer and the owner.

1. Re-run `supabase/setup.sql` once (adds payment columns; safe to run again).
2. Razorpay (razorpay.com, start in Test mode): Dashboard → API Keys → put `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in `.env`. Webhooks → add `https://YOUR-SITE/api/pay/webhook` with events payment.captured and order.paid, choose a secret and put it in `RAZORPAY_WEBHOOK_SECRET`.
3. Supabase → Project settings → API → copy the **service_role** key into `SUPABASE_SERVICE_ROLE_KEY` (server only, never share it).
4. WhatsApp (optional but needed for fully automatic messages): Meta WhatsApp Business Cloud API → `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID`. Messages to people who have not messaged you first must use approved templates. Create two templates (language English) and set `WHATSAPP_TEMPLATE_GUEST` and `WHATSAPP_TEMPLATE_OWNER`:
   - Guest (8 variables): `Hi {{1}}, your booking at {{2}} is confirmed. Check-in {{3}}, check-out {{4}}, guests {{5}}, amount paid {{6}}. Location: {{7}}. Booking ID {{8}}.`
   - Owner (11 variables): `New paid booking {{1}}: {{2}}, mobile {{3}}, villa {{4}}, check-in {{5}}, check-out {{6}}, nights {{7}}, guests {{8}}, group {{9}}, amount {{10}}, payment ID {{11}}.`
   If WhatsApp is not set up, the success screen shows all booking and location details and opens the owner's WhatsApp chat with the customer's details already typed.
Restart the site after editing `.env`.

## Rooms, cancellation and payment screen (v10)
- **Admin → Rooms**: add rooms to any villa (details, AC/Non-AC, 24 hrs price, weekend price, optional 12 hrs price, amenities, photos). Also reachable from Admin → Villas ("+ Room").
- Rooms are booked on their own at `/rooms/<slug>`; the **Rooms** tab on `/villas?type=room` lists them. A room page shows 12 hrs / 24 hrs stay rules and "ID proof is a must".
- **Availability**: booking the whole villa blocks all its rooms; booking one room blocks the whole villa and that room (other rooms stay free). Enforced in the database.
- Timings and policies live in `lib/data.ts` (`CHECK_IN`, `CHECK_OUT`, `RULES`, `ROOM_RULES`, `CANCELLATION`).
- Booking: Family/Friends → agree to rules → **UPI → Pay through QR code** (radio shows the QR) → green **I have paid**. Set `NEXT_PUBLIC_AUTO_PAY=1` to use the Razorpay window instead.
- **Run `supabase/setup.sql` again once** (adds the rooms table and the new booking rules).
