# Evergreen Nursery

A responsive React + Vite storefront demo for Evergreen Nursery. The shop includes 52 nursery and garden products, category browsing, search and sorting, product details, cart and wishlist, a mock checkout, demo account sign-in, contact and trade inquiry forms, a photo gallery lightbox, FAQs, and a nursery story page.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with `npm run preview`.

## Demo notes

- Cart, wishlist, and demo account are persisted in browser `localStorage`.
- Checkout intentionally does not collect payment details or submit an order to a server.
- Contact, bulk inquiry, and newsletter forms show client-side confirmation only.
- Product and category content lives in `src/data/products.json` and `src/data/categories.json`.
- Product photography is served by Unsplash and requires an internet connection.
