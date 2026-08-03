# DonutSMP AC Bot

Simple Discord bot that posts **AC - on** every hour.

## Setup Instructions

### 1. Create a Discord Bot
1. Go to https://discord.com/developers/applications
2. Click **New Application** → give it a name (e.g. "AC Status")
3. Go to the **Bot** tab on the left
4. Click **Add Bot** → confirm
5. Under **Token**, click **Reset Token** / **Copy** and save it somewhere safe
6. Scroll down and turn **ON** these Privileged Gateway Intents if shown (not required for this bot, but good to have):
   - Server Members Intent (optional)

### 2. Invite the Bot to Your Server
1. Go to the **OAuth2** → **URL Generator** tab
2. Under **Scopes**, check `bot`
3. Under **Bot Permissions**, check:
   - Send Messages
   - View Channels
4. Copy the generated URL at the bottom and open it in your browser
5. Select your server and authorize the bot

### 3. Get the Channel ID
1. In Discord, go to **User Settings** → **Advanced** → turn on **Developer Mode**
2. Right-click the channel where you want the bot to post
3. Click **Copy Channel ID**

### 4. Configure the Bot
1. Rename `.env.example` to `.env`
2. Open `.env` and paste your values:
   ```
   DISCORD_TOKEN=your_actual_bot_token
   CHANNEL_ID=your_actual_channel_id
   ```

### 5. Install & Run
```bash
npm install
npm start
```

The bot will post **AC - off** once when it starts, then every hour after that.

## Hosting Options (so it runs 24/7)
- Local PC (keep the terminal open)
- Railway.app (free tier)
- Render.com (free tier)
- A cheap VPS
- Replit (free, but can sleep)

## Notes
- Keep your `.env` file private. Never share your bot token.
- The bot only needs the `Send Messages` permission.
