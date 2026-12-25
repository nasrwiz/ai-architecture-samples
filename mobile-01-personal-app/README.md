# Personal mobile app sample

Sample for the tutorial: https://nasrullah.me/technology/mobile-app-with-ai/personal-mobile-app

This is the fictional Amina Rahman app from the tutorial. It is a phone-first web app: Home, About, Work, Contact and Privacy. It opens in a browser. It is not a published App Store or Google Play listing.

The facts come from `facts.md`. There are no invented clients, reviews or publications.

## Open the files

Open `index.html` in a browser and narrow the window to a phone width. The screens share `styles.css` and a bottom tab bar.

## Run a local server

From the repository root:

```bash
node mobile-01-personal-app/src/serve.mjs
```

Then open http://127.0.0.1:4181

## Check the sample

```bash
node mobile-01-personal-app/src/check.mjs
```

## What to notice

- One public name on every screen
- A short map a visitor can use in one tap
- Contact that does not invent a reply time
- A privacy note because even a sample app should say what it collects
