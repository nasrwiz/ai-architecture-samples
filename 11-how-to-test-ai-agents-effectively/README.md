# How to Test AI Agents Effectively

Sample for the guide: https://nasrullah.me/architecture/how-to-test-ai-agents-effectively

Five cases: success, missing fact, tool failure, out-of-job request, and unsafe ask.

This folder is a teaching sample. It uses a fake model path and made-up handbook data. It does not call a live model, a live WhatsApp number, or a company system.

## Run

From the repository root:

```bash
node 11-how-to-test-ai-agents-effectively/src/run.mjs
```

## Configuration

See `config.json`. Values are placeholders. Keep real keys in secret storage, not in this repo.

## What to notice

- The job is narrow.
- Tools sit on an allow list where the guide needs one.
- A person stays responsible for risky acts.
- The sample prints a trail or a result a reader can inspect.
