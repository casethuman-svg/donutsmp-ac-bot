require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const HOUR_MS = 60 * 60 * 1000; // 1 hour

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
  postMessage();                     // post once when the bot starts
  setInterval(postMessage, HOUR_MS); // then every hour
});

async function postMessage() {
  try {
    const channel = await client.channels.fetch(process.env.CHANNEL_ID);
    if (!channel) {
      console.error('Channel not found. Check your CHANNEL_ID in .env');
      return;
    }
    await channel.send('**AC - on**');
    console.log(`[${new Date().toLocaleString()}] Posted: AC - on`);
  } catch (err) {
    console.error('Failed to post message:', err.message);
  }
}

client.login(process.env.DISCORD_TOKEN);
