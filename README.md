# Phase 0 Spike — Telegram Mini App Skeleton (Serverless webhook)

This repo now implements the bot as a Vercel Serverless Function (no polling, no persistent worker).

What changed
- Added: api/webhook.js — Vercel Serverless Function that processes Telegram updates via webhook using grammy
- Removed dependence on a Background Worker or Render. Use Vercel (free) to deploy both the static Mini App and the webhook function.

Quick summary
- Hosting recommendation: Vercel (Serverless Functions). Simpler for grammy (Node environment, no bundling) and free to sign up without payment info.
- The static Mini App is served from /webapp (Vercel will serve static files).
- Set two Environment Variables in Vercel Project settings:
  - BOT_TOKEN = <your Telegram bot token>
  - WEB_APP_URL = https://<your-vercel-app>.vercel.app (the static site URL)

Set Telegram webhook (run this yourself after deployment):

Open in browser (replace placeholders):
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=https://<YOUR_VERCEL_URL>/api/webhook

Or curl:

curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
  -d "url=https://<YOUR_VERCEL_URL>/api/webhook"

Verification steps (you must perform on mobile):
- Deploy the Vercel project from this GitHub repo.
- Set BOT_TOKEN and WEB_APP_URL in Vercel dashboard.
- Call the setWebhook URL above with your bot token.
- In Telegram mobile app, send /start to your bot username and tap the "Open Tool" button. The Mini App should open inside Telegram and show "Mini App Connected" and non-empty initData.

No secrets are in the repo. Do NOT commit BOT_TOKEN.
