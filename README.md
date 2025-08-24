# Visual Fisher–style Discord Bot (Modern)

## Quick Start

1. Create a bot at the Discord Developer Portal and copy its token.
2. Create a `.env` file from `.env.example` and set `DISCORD_TOKEN`.
3. Install deps and run:

```bash
npm install
npm run start:bot
```

The bot sets a Visual Fisher–like presence and provides a `/fish` command that replies with an embed and buttons styled similarly to Visual Fisher (for demo purposes only).

> Note: This project also contains legacy automation files (`index.js`, `dc.js`) that use Puppeteer to interact with the Discord web UI. The modern bot in `bot.js` is recommended.
