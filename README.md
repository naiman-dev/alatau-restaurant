# alatau-restaurant

Trilingual Kazakh restaurant with 30 dishes, ingredient search, favourites, a gallery and cancellable local reservations in Almaty time.

[Live demo](https://naiman-dev.github.io/alatau-restaurant/) · [Mobile capture](mobile.webp)

![Desktop preview](desktop.webp)

## Run

Use Node 26 and npm (npm.cmd on Windows).

    npm ci
    npm run dev
    npm test
    npm run build
    node flow.mjs
    npm run preview

The Playwright flow requires installed Google Chrome and a production build.

## Architecture

React, TypeScript, Vite, Lucide, Fontsource and local CSS. main.tsx composes hash routes with shared primitives in ui.tsx. Relative assets support Pages subdirectories and refreshes. No remote database, payment or authentication. Use fictional data. Clear site storage to remove saved state. Open #admin for local catalogue CRUD, preview, image replacement, JSON import/export and reset. Use exports from this app only. It is not a protected server CMS. The catalogue uses generated illustrative images. See CREDITS.md for Unsplash photography. 

## Deployment

Enable GitHub Pages with GitHub Actions. Push main or run Pages manually to build, test and publish dist. Change the canonical host in metadata, sitemap and robots for a fork.

## Optional leads

The default form sends nothing. Deploy worker.mjs separately using Cloudflare Workers and the rate limit binding in wrangler.jsonc. Configure ORIGIN (exact frontend origin without trailing slash), BOT_TOKEN, CHAT_ID, RESEND_KEY, MAIL_FROM (verified sender) and MAIL_TO via Worker secrets. Set VITE_ENDPOINT to the public Worker URL when building the frontend. Never include credentials in the frontend. The Worker checks origin, input, honeypot and per-IP limits and requires acceptance by both Telegram and Resend. Partial failure can leave one copy delivered. Add consent, retention controls and idempotent retries before production. Reservations remain local.
