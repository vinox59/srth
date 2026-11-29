# Swami Ramanatha Tourist Home (SRTH) — website

React + Vite site in the logo's maroon (`#3a0d12`) and gold. Pages: Home, About, Gallery, Rooms, Contact Us.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## What to edit

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, address, map location | `src/data/site.js` → `SITE` (look for `TODO`) |
| Room types, capacity, amenities, **prices** | `src/data/site.js` → `ROOMS` (`price: null` shows "Rates on request") |
| Nearby places, gallery list, page copy | `src/data/site.js`, `src/pages/*.jsx` |
| Colours / fonts | CSS variables at the top of `src/styles/global.css` |

## Photos

Drop real photos in `public/` and they appear automatically (a placeholder tile shows until then):

- `public/images/rooms/<room-id>.jpg` — e.g. `standard-room.jpg`, `deluxe-ac-room.jpg`
- `public/images/gallery/<id>.jpg` — e.g. `front-view.jpg`, `reception.jpg` (ids are in `GALLERY`)
- `public/images/property/front-view.jpg` — About page photo

## Adding payment later

The booking form is already wired to two functions in `src/services/booking.js`:

1. `createBookingRequest(payload)` — save the booking in your backend.
2. `startPayment(booking)` — open your gateway's checkout (Razorpay, PhonePe, Cashfree, Stripe …).

`sendEnquiry()` does the same for the Contact form. They currently only simulate a response and the UI shows a
"demo mode" notice. When connected, set `demoMode: false` in `src/data/site.js`.

## Notes

- Room names, amenities, "Why stay with us" and About copy are draft text — replace with the real details.
- Headings use Cinzel / Cormorant Garamond / Jost from Google Fonts (needs internet).
- The hero shows the original logo image (`public/logo-srth.jpg`); header/footer use an inline SVG version of the emblem.
