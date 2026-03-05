# 🤖 Telegram Bot Setup Guide

## Prerequisites

1. **Telegram Account**
2. **Node.js 18+** installed
3. **Backend services** running

---

## Step 1: Create Telegram Bot

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow the prompts:
   - Choose a name: `AI Astrology Bot`
   - Choose a username: `AIAstrologyBot` (must end with 'bot')
4. Save the **bot token** provided by BotFather

---

## Step 2: Configure Bot

```bash
cd telegram-bot

# Copy environment template
cp .env.example .env

# Edit .env file
nano .env
```

Add your bot token:
```
TELEGRAM_BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
API_BASE_URL=http://localhost:8002
AI_API_URL=http://localhost:8003
```

---

## Step 3: Install Dependencies

```bash
npm install
```

---

## Step 4: Run Bot

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Using PM2 (Recommended for Production)
```bash
pm2 start bot.js --name telegram-bot
pm2 save
```

---

## Available Commands

| Command | Description |
|---------|-------------|
| `/start` | Welcome message and bot introduction |
| `/help` | Show all available commands |
| `/panchangam` | Get today's Tamil Panchangam |
| `/rasi` | Get Rasi Palan (zodiac predictions) |
| `/chat <message>` | Chat with AI Astrologer |
| `/plans` | View subscription plans |
| `/about` | About the platform |

---

## Features

### 1. Daily Panchangam
- Automatic broadcast at 8 AM daily
- Tithi, Nakshatra, Tamil date
- Sunrise/Sunset times
- Auspicious times

### 2. Rasi Palan
- Interactive zodiac selection
- Daily predictions
- Career, Love, Finance, Health
- Lucky number and color

### 3. AI Chat
- Conversational AI astrologer
- Tamil language support
- Context-aware responses
- Session management

### 4. Subscription Info
- Plan details
- Pricing information
- Direct link to website

---

## Customization

### Add More Commands

Edit `bot.js`:

```javascript
bot.onText(/\/mycommand/, (msg) => {
  const chatId = msg.chat.id
  bot.sendMessage(chatId, 'Your response here')
})
```

### Change Broadcast Time

Edit the cron schedule in `bot.js`:

```javascript
// Current: 8 AM daily
cron.schedule('0 8 * * *', async () => {
  // Broadcast logic
})

// Change to 7 AM
cron.schedule('0 7 * * *', async () => {
  // Broadcast logic
})
```

### Add User Subscriptions

Implement a subscription system to track users who want daily updates:

```javascript
const subscribers = new Set()

bot.onText(/\/subscribe/, (msg) => {
  const chatId = msg.chat.id
  subscribers.add(chatId)
  bot.sendMessage(chatId, '✅ Subscribed to daily updates!')
})

// In broadcast function
subscribers.forEach(chatId => {
  bot.sendMessage(chatId, message)
})
```

---

## Deployment

### Option 1: VPS/Server

```bash
# Clone repository
cd /var/www/aiastrology
cd telegram-bot

# Install dependencies
npm install

# Start with PM2
pm2 start bot.js --name telegram-bot
pm2 startup
pm2 save
```

### Option 2: Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["npm", "start"]
```

Run:
```bash
docker build -t telegram-bot .
docker run -d --name telegram-bot --env-file .env telegram-bot
```

---

## Troubleshooting

### Bot not responding
1. Check if bot is running: `pm2 status`
2. Check logs: `pm2 logs telegram-bot`
3. Verify bot token in `.env`
4. Ensure backend services are running

### API errors
1. Check backend service URLs
2. Verify services are accessible
3. Check network/firewall settings

### Polling errors
1. Only one instance can run per bot token
2. Stop other instances: `pm2 delete telegram-bot`
3. Restart: `pm2 start bot.js --name telegram-bot`

---

## Security Best Practices

1. **Never commit `.env` file** to version control
2. **Use environment variables** for sensitive data
3. **Implement rate limiting** to prevent abuse
4. **Validate user input** before processing
5. **Use HTTPS** for API calls in production

---

## Testing

### Test Commands
```bash
# In Telegram, send to your bot:
/start
/help
/panchangam
/rasi
/chat What is my lucky number?
/plans
```

### Monitor Logs
```bash
pm2 logs telegram-bot --lines 100
```

---

## 🕉️ வாழ்க வளமுடன்!

Your Telegram bot is now ready to serve users!

**Bot Username**: @YourBotUsername  
**Support**: support@aiastrology.com
