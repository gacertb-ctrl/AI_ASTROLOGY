require('dotenv').config()
const TelegramBot = require('node-telegram-bot-api')
const axios = require('axios')
const cron = require('node-cron')

// Bot configuration
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN'
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8002'
const AI_API_URL = process.env.AI_API_URL || 'http://localhost:8003'

// Create bot
const bot = new TelegramBot(BOT_TOKEN, { polling: true })

// User sessions for AI chat
const userSessions = new Map()

console.log('🕉️ AI Astrology Telegram Bot Started!')

// Welcome message
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id
    const welcomeMessage = `
🕉️ *Welcome to AI Astrology Bot!*

வணக்கம்! (Vanakkam!)

I can help you with:

📅 */panchangam* - Today's Tamil Panchangam
🌟 */horoscope* - Get your horoscope
🔮 */rasi* - Rasi Palan (Zodiac predictions)
🤖 */chat* - Chat with AI Astrologer
💰 */plans* - View subscription plans
📖 */help* - Show all commands

Choose a command to get started!
  `
    bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'Markdown' })
})

// Help command
bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id
    const helpMessage = `
📚 *Available Commands:*

📅 */panchangam* - Today's Tamil Panchangam
🌟 */horoscope* - Generate horoscope (requires birth details)
🔮 */rasi* - Rasi Palan predictions
🤖 */chat <message>* - Chat with AI Astrologer
💰 */plans* - View subscription plans
ℹ️ */about* - About this bot

*Examples:*
\`/chat What is my lucky number?\`
\`/horoscope\`
\`/rasi\`

🕉️ வாழ்க வளமுடன்!
  `
    bot.sendMessage(chatId, helpMessage, { parse_mode: 'Markdown' })
})

// Panchangam command
bot.onText(/\/panchangam/, async (msg) => {
    const chatId = msg.chat.id

    try {
        bot.sendMessage(chatId, '⏳ Fetching today\'s Panchangam...')

        const response = await axios.get(`${API_BASE_URL}/panchangam/today`)
        const data = response.data

        const message = `
📅 *Tamil Panchangam - ${data.date}*

🌙 *Tithi:* ${data.tithi}
🌟 *Nakshatra:* ${data.nakshatra}
📆 *Tamil Date:* ${data.tamil_date}
⏰ *Sunrise:* ${data.sunrise}
🌅 *Sunset:* ${data.sunset}

✨ *Auspicious Times:*
${data.auspicious_times?.map(t => `• ${t}`).join('\n') || 'Check website for details'}

🕉️ வாழ்க வளமுடன்!
    `

        bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
    } catch (error) {
        console.error('Panchangam error:', error.message)
        bot.sendMessage(chatId, '❌ Unable to fetch Panchangam. Please try again later.')
    }
})

// Rasi Palan command
bot.onText(/\/rasi/, (msg) => {
    const chatId = msg.chat.id

    const rasiKeyboard = {
        reply_markup: {
            inline_keyboard: [
                [
                    { text: '♈ மேஷம் (Aries)', callback_data: 'rasi_aries' },
                    { text: '♉ ரிஷபம் (Taurus)', callback_data: 'rasi_taurus' }
                ],
                [
                    { text: '♊ மிதுனம் (Gemini)', callback_data: 'rasi_gemini' },
                    { text: '♋ கடகம் (Cancer)', callback_data: 'rasi_cancer' }
                ],
                [
                    { text: '♌ சிம்மம் (Leo)', callback_data: 'rasi_leo' },
                    { text: '♍ கன்னி (Virgo)', callback_data: 'rasi_virgo' }
                ],
                [
                    { text: '♎ துலாம் (Libra)', callback_data: 'rasi_libra' },
                    { text: '♏ விருச்சிகம் (Scorpio)', callback_data: 'rasi_scorpio' }
                ],
                [
                    { text: '♐ தனுசு (Sagittarius)', callback_data: 'rasi_sagittarius' },
                    { text: '♑ மகரம் (Capricorn)', callback_data: 'rasi_capricorn' }
                ],
                [
                    { text: '♒ கும்பம் (Aquarius)', callback_data: 'rasi_aquarius' },
                    { text: '♓ மீனம் (Pisces)', callback_data: 'rasi_pisces' }
                ]
            ]
        }
    }

    bot.sendMessage(chatId, '🔮 Select your Rasi (Zodiac Sign):', rasiKeyboard)
})

// Handle rasi selection
bot.on('callback_query', async (query) => {
    const chatId = query.message.chat.id
    const data = query.data

    if (data.startsWith('rasi_')) {
        const rasi = data.replace('rasi_', '')

        try {
            bot.sendMessage(chatId, `⏳ Fetching ${rasi} predictions...`)

            const response = await axios.get(`${API_BASE_URL}/rasi-palan/${rasi}`)
            const prediction = response.data

            const message = `
🔮 *Rasi Palan - ${rasi.charAt(0).toUpperCase() + rasi.slice(1)}*

📅 *Today's Prediction:*
${prediction.today || 'Good day ahead!'}

💼 *Career:* ${prediction.career || 'Positive'}
❤️ *Love:* ${prediction.love || 'Harmonious'}
💰 *Finance:* ${prediction.finance || 'Stable'}
🏥 *Health:* ${prediction.health || 'Good'}

⭐ *Lucky Number:* ${prediction.lucky_number || Math.floor(Math.random() * 9) + 1}
🎨 *Lucky Color:* ${prediction.lucky_color || 'Yellow'}

🕉️ வாழ்க வளமுடன்!
      `

            bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
        } catch (error) {
            console.error('Rasi error:', error.message)
            bot.sendMessage(chatId, '❌ Unable to fetch predictions. Please try again later.')
        }
    }

    bot.answerCallbackQuery(query.id)
})

// AI Chat command
bot.onText(/\/chat (.+)/, async (msg, match) => {
    const chatId = msg.chat.id
    const userMessage = match[1]

    try {
        bot.sendMessage(chatId, '🤖 Thinking...')

        // Get or create session
        let conversationHistory = userSessions.get(chatId) || []

        const response = await axios.post(`${AI_API_URL}/chat`, {
            message: userMessage,
            conversation_history: conversationHistory,
            language: 'tamil'
        })

        const aiResponse = response.data.response

        // Update session
        conversationHistory.push(
            { role: 'user', content: userMessage },
            { role: 'assistant', content: aiResponse }
        )

        // Keep only last 10 messages
        if (conversationHistory.length > 10) {
            conversationHistory = conversationHistory.slice(-10)
        }

        userSessions.set(chatId, conversationHistory)

        bot.sendMessage(chatId, `🤖 *AI Astrologer:*\n\n${aiResponse}`, { parse_mode: 'Markdown' })
    } catch (error) {
        console.error('AI Chat error:', error.message)
        bot.sendMessage(chatId, '❌ Unable to process your message. Please try again.')
    }
})

// Plans command
bot.onText(/\/plans/, (msg) => {
    const chatId = msg.chat.id

    const plansMessage = `
💰 *Subscription Plans*

🆓 *Free Plan - ₹0*
• Daily Panchangam
• Basic Horoscope
• 5 AI Chat Messages/Day

⭐ *Basic Plan - ₹99/month*
• Everything in Free
• Unlimited AI Chat
• Detailed Horoscope
• Compatibility Reports

💎 *Premium Plan - ₹299/month*
• Everything in Basic
• Priority AI Responses
• Monthly Consultation (15 min)
• Advanced Analytics

🔮 *Consultation Plans*
• Video Call: ₹499 (30 min)
• Phone Call: ₹399 (30 min)
• Chat Session: ₹299 (30 min)

Visit our website to subscribe:
https://aiastrology.com/pricing

🕉️ வாழ்க வளமுடன்!
  `

    bot.sendMessage(chatId, plansMessage, { parse_mode: 'Markdown' })
})

// About command
bot.onText(/\/about/, (msg) => {
    const chatId = msg.chat.id

    const aboutMessage = `
🕉️ *AI Astrology Platform*

Combining ancient Tamil astrology wisdom with modern AI technology.

*Features:*
• Tamil Panchangam
• Horoscope Generation
• Rasi Palan
• AI-Powered Astrology Chat
• Consultation Booking
• And much more!

*Website:* https://aiastrology.com
*Email:* support@aiastrology.com

Built with ❤️ for the Tamil community

🕉️ வாழ்க வளமுடன்!
  `

    bot.sendMessage(chatId, aboutMessage, { parse_mode: 'Markdown' })
})

// Daily Panchangam broadcast (8 AM every day)
cron.schedule('0 8 * * *', async () => {
    console.log('📅 Sending daily Panchangam broadcast...')

    try {
        const response = await axios.get(`${API_BASE_URL}/panchangam/today`)
        const data = response.data

        const message = `
🌅 *Good Morning! Today's Panchangam*

📅 ${data.date}
🌙 Tithi: ${data.tithi}
🌟 Nakshatra: ${data.nakshatra}
📆 Tamil Date: ${data.tamil_date}

⏰ Sunrise: ${data.sunrise}
🌅 Sunset: ${data.sunset}

🕉️ வாழ்க வளமுடன்!

Use /help to see all commands
    `

        // Broadcast to all subscribed users (implement subscription logic)
        // For now, this is a placeholder
        console.log('Daily Panchangam ready for broadcast')
    } catch (error) {
        console.error('Daily broadcast error:', error.message)
    }
})

// Error handling
bot.on('polling_error', (error) => {
    console.error('Polling error:', error.message)
})

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down bot...')
    bot.stopPolling()
    process.exit(0)
})

console.log('✅ Bot is running. Press Ctrl+C to stop.')
