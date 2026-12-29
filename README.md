# NEXORA AI
**Intelligence Without Limits**

NEXORA AI is a custom AI platform project with a distinctive dark workspace interface.

## Separate project files

- `index.html` — Overview dashboard
- `chat.html` — AI conversation workspace
- `studio.html` — Creative Studio
- `research.html` — Research Desk
- `model-lab.html` — Assistant identity and model configuration
- `settings.html` — Workspace preferences
- `assets/css/style.css` — Shared design system and responsive styles
- `assets/js/app.js` — Shared interface interactions

Each page is a separate HTML file. Styling and browser interactions are kept in their own shared CSS and JavaScript files.

## Current status

This is a frontend foundation. The AI model, media generation, live web research, accounts, cloud memory and database are not connected yet. The interface does not pretend that unavailable AI services are working.

## Deployment

Deploy the repository root as a static site on Vercel. The entry page is `index.html`.

## Next development phases

1. Add a secure server-side AI endpoint and connect a model provider.
2. Add accounts and persistent chat history.
3. Add image and video generation providers.
4. Add live research and source citations.
5. Add privacy, usage and account controls.

Never commit API keys, passwords or private tokens to this repository.
