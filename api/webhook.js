const { Bot, InlineKeyboard } = require('grammy');

const TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEB_APP_URL;

if (!TOKEN) {
  console.error('ERROR: BOT_TOKEN is not set in env');
}
if (!WEB_APP_URL) {
  console.error('WARNING: WEB_APP_URL is not set in env');
}

// Create bot once in module scope so handlers are registered only once across warm invocations
const bot = new Bot(TOKEN || '');

bot.command('start', async (ctx) => {
  try {
    const keyboard = new InlineKeyboard().webApp('Open Tool', WEB_APP_URL);
    await ctx.reply('Tap the button below to open the Mini App:', {
      reply_markup: keyboard
    });
  } catch (err) {
    console.error('Failed to send /start reply:', err);
  }
});

// Export Vercel Serverless Function handler
module.exports = async (req, res) => {
  if (req.method === 'POST') {
    try {
      await bot.handleUpdate(req.body);
      res.status(200).send('OK');
    } catch (err) {
      console.error('Error handling update:', err);
      res.status(500).send('Error');
    }
  } else {
    res.status(200).send('Telegram webhook endpoint — POST updates only');
  }
};
