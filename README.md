# Phase 0 Spike — Telegram Mini App Skeleton

This repository contains a minimal Telegram bot (grammy) and a static Web App (Telegram Mini App) used to validate that a Web App can be opened inside the Telegram mobile client.

Structure
- index.js         — grammy bot that responds to /start with a Web App inline button
- package.json
- Procfile         — for Render deployment (worker)
- webapp/index.html — static Mini App page
- report.md        — template to fill during verification
- README.md

Important: Do NOT commit your BOT_TOKEN or any secrets. Use Render Environment variables (BOT_TOKEN and WEB_APP_URL).
