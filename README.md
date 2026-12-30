# GOOGLY AI — starter project

This is a starter code project, not a deployed/live AI service yet.

## Files
- `public/index.html` — responsive chat interface with browser speech input/output
- `server.js` — Node.js backend that calls the Gemini API
- `.env.example` — example environment variable names

## Run locally
1. Install Node.js on a computer.
2. Run `npm install`.
3. Set `GEMINI_API_KEY` as an environment variable.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Deploy
Deploy this Node.js project to a hosting provider that supports Node.js. Add `GEMINI_API_KEY` in the provider's private environment-variable settings. Never commit a real API key to GitHub or share it in chat.

Free hosting and API quotas can change and may have limits. Do not enable paid billing if you want to keep the project at ₹0.

## Current limitations
This starter has text chat and browser speech input/output. Image upload is only a UI placeholder; image recognition, web search grounding, accounts, saved chat history, phone calling, and always-on wake-word listening are not implemented yet.
