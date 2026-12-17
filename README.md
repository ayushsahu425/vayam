# Vayam Trithala Global Foundation website

A responsive single-page React + TypeScript + Vite website based on the supplied VTGF NGO Profile brochure.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Editable content

- Programme cards and categories: `src/App.tsx` (`projects` array)
- Working sectors: `src/App.tsx` (`sectors` array)
- Navigation and bank transfer details: `src/App.tsx` (`nav` and `bank` arrays)
- Brand palette and responsive styling: `src/styles.css`
- Brochure-derived image assets: `public/images/`

## Before publishing

1. Add approved trustee/director/management/advisory profiles and photographs.
2. Add verified 12A and 80G registration details if applicable; the supplied brochure says these are “To be added”.
3. Upload approved annual reports, audited statements and statutory certificates.
4. Replace generic social media links with the Foundation's official profile URLs.
5. Connect a payment gateway for online donations if required. The current donation section displays the bank details printed in the brochure.
6. Connect the enquiry form to a backend/form service. Currently it opens the visitor's email application with the enquiry pre-filled.
7. Confirm all registration details and bank details with the Foundation before going live.

The project is structured so that new programmes and projects can be added by editing the data arrays without rebuilding the page layout.
