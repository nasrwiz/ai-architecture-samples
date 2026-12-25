# Website AI assistant sample

Sample for the tutorial: https://nasrullah.me/technology/website-development/website-ai-assistant

This sample adds a chat box to the fictional Amina Rahman site. The browser calls `/api/assistant`. The server answers from `data/knowledge.json`. If the knowledge file does not contain the answer, the assistant says so and links to the contact page.

This beginner sample does not call a live model and does not store an API key. A later version can send retrieved page text to a model from the server.

## Run

From the repository root:

```bash
node website-03-ai-assistant/src/server.mjs
```

Then open http://127.0.0.1:4173

Try:
- What is this site?
- What is the weather on Mars?
- I want a refund for order 1001

## Check the sample

```bash
node website-03-ai-assistant/src/check.mjs
```

## What to notice

- The page says the visitor is talking to an assistant
- The browser contains no model key
- Unknown questions are refused
- Private or order questions go to a person
- Long questions and floods are limited
