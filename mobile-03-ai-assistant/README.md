# Mobile app assistant sample

Sample for the tutorial: https://nasrullah.me/technology/mobile-app-with-ai/mobile-ai-assistant

This sample adds a chat screen to the fictional Amina Rahman app. The app calls `/api/assistant`. The server answers from `data/knowledge.json`. If the knowledge file does not contain the answer, the assistant says so and links to the contact screen.

This beginner sample does not call a live model and does not store an API key. A later version can send retrieved text to a model from the server.

This sample opens in a browser. It is not a published App Store or Google Play listing.

## Run

From the repository root:

```bash
node mobile-03-ai-assistant/src/server.mjs
```

Then open http://127.0.0.1:4183

Try:
- What is this app?
- What is the weather on Mars?
- I want a refund for order 1001

## Check the sample

```bash
node mobile-03-ai-assistant/src/check.mjs
```

## What to notice

- The screen says the visitor is talking to an assistant
- The app contains no model key
- Unknown questions are refused
- Private or order questions go to a person
- Long questions and floods are limited
