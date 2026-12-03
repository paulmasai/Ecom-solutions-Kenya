# Web build site

This is a separate static Next.js site intended for `https://build.ecommercesolutions.co.ke`. It has four routes: Home, Packages, Portfolio, and Book. The existing AI coaching site remains at the repository root and is not changed by this site build.

## Local preview

From the repository root:

```bash
npm run dev:web
```

Open `http://localhost:3001`.

## Production export

```bash
npm run typecheck:web
npm run build:web
```

The static output is written to `build-site/out/`. Deploy that directory as a separate static site and attach `build.ecommercesolutions.co.ke` in the hosting provider's domain settings. DNS and hosting are not configured by this repository yet.

`NEXT_PUBLIC_WHATSAPP_NUMBER` can override the public WhatsApp recipient; the default matches the number already used by the coaching website. Build again after changing it. M-Pesa Till/Paybill details and client-approved portfolio material are pending owner supply; the booking flow shares payment instructions only after direct scope confirmation.

## Content notes

- Package names, prices, durations and scope are based on the owner's supplied draft.
- The villa screen is an illustrative concept, not client work or a measured speed result.
- The form prepares a WhatsApp message draft; it does not store the enquiry or take payment.
