# E-commerce website sample

Sample for the tutorial: https://nasrullah.me/technology/website-development/ecommerce-website

This is the fictional North Window Ceramics shop. It has a catalog, product pages, a cart, shipping and refunds pages, and a sample checkout.

The browser sends product ids and quantities. The server looks up the prices in `data/products.json`. The sample checkout does not collect a card number. A live shop would use a payment provider’s hosted page and confirm payment on the server.

## Run

From the repository root:

```bash
node website-02-ecommerce/src/server.mjs
```

Then open http://127.0.0.1:4172

## Check the sample

```bash
node website-02-ecommerce/src/check.mjs
```

## What to notice

- One product file is the source of names and prices
- An unavailable product cannot be checked out
- A cancelled payment does not become a paid order
- The thank-you page reads the order status from the server
- No secret key is stored in this repository
