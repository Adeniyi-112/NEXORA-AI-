# NEXORA AI
**Intelligence Without Limits**

NEXORA AI is a custom AI workspace with separate pages and a server-side AI gateway.

## Files
- `index.html` — Overview
- `chat.html` — AI chat
- `studio.html` — Creative Studio (provider integration pending)
- `research.html` — Research Desk (provider integration pending)
- `model-lab.html` — Assistant identity settings
- `settings.html` — Workspace preferences
- `assets/css/style.css` — Shared styles
- `assets/js/app.js` — Browser interactions and chat client
- `api/chat.js` — Server-side, provider-compatible chat gateway

## AI provider configuration
The backend uses an OpenAI-compatible Chat Completions API. It does not hard-code a provider. Before choosing one, check that provider's current terms permit the intended audience and use case.

Set these as encrypted Vercel environment variables (never in frontend files or GitHub):
- `NEXORA_AI_BASE_URL` — provider API base URL, e.g. its documented HTTPS API root
- `NEXORA_AI_API_KEY` — private API key
- `NEXORA_AI_MODEL` — exact model identifier supported by the provider

After setting variables for Production, Preview and Development as needed, redeploy the project. The API expects a compatible `POST /chat/completions` endpoint.

## Privacy and current limits
- API keys remain on the server.
- Chat history currently exists only in the active browser session and is not saved to a database.
- Add provider-specific safety, age, privacy and rate-limit checks before public launch.
- Creative generation and live web research are not connected by this chat endpoint.

Never commit API keys, passwords or private tokens to this repository.
