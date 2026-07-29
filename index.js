const { Bot, InlineKeyboard } = require('grammy');

const TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEB_APP_URL;

if (!TOKEN) {
  console.error('ERROR: BOT_TOKEN is not set in env');
  process.exit(1);
}
if (!WEB_APP_URL) {
  console.error('ERROR: WEB_APP_URL is not set in env');
  process.exit(1);
}

const bot = new Bot(TOKEN);

bot.command('start', async (ctx) => {
  try {
    const keyboard = new InlineKeyboard().webApp('Open Tool', WEB_APP_URL);
    await ctx.reply('Tap the button below to open the Mini App:', {
      reply_markup: keyboard
    });
  } catch (err) {
    console.error('Failed to send /start reply:', err);
    throw err;
  }
});

bot.on('message', (ctx) => {
  return ctx.reply('Send /start to open the Mini App.');
});

bot.start().then(() => {
  console.log('Bot started (long polling).');
}).catch((err) => {
  console.error('Failed to start bot:', err);
  process.exit(1);
});

process.on('SIGINT', () => bot.stop('SIGINT'));
process.on('SIGTERM', () => bot.stop('SIGTERM'));
