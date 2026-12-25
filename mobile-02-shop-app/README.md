# Mobile shop app sample

Sample for the tutorial: https://nasrullah.me/technology/mobile-app-with-ai/mobile-shop-app

This is the fictional North Window Ceramics shop as a phone-first web app. It has a catalog, product screens, a cart, shipping and refunds notes, and a sample checkout.

The browser sends product ids and quantities. The server looks up the prices in `data/products.json`. The sample checkout does not collect a card number. A live shop would use a payment provider’s hosted page and confirm payment on the server.

This sample opens in a browser. It is not a published App Store or Google Play listing.

## Run

From the repository root:

```bash
node mobile-02-shop-app/src/server.mjs
```

Then open http://127.0.0.1:4182

## Check the sample

```bash
node mobile-02-shop-app/src/check.mjs
```

## What to notice

- One product file is the source of names and prices
- An unavailable product cannot be checked out
- A cancelled payment does not become a paid order
- The thank-you screen reads the order status from the server
- No secret key is stored in this repository
