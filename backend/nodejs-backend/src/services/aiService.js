'use strict';

const axios = require('axios');
const config = require('../config');
const Conversation = require('../models/Conversation');

const SYSTEM_PROMPT = `You are an expert Tamil astrologer with deep knowledge of Vedic astrology, Panchangam, Rasi Palan, and South Indian astrology traditions. 
Provide accurate, culturally sensitive predictions and guidance. 
You can respond in both Tamil and English based on the user's preference.
Always be respectful and ethical in your predictions.`;

/**
 * Send a chat message to Groq AI and get a response
 */
async function chat(userId, message, language = 'english', conversationId = null) {
    let conversation;

    // Load or create conversation
    if (conversationId) {
        conversation = await Conversation.findById(conversationId);
    }
    if (!conversation) {
        conversation = new Conversation({ user_id: userId, platform: 'web', messages: [] });
    }

    // Add user message
    conversation.messages.push({ role: 'user', content: message, language });

    // Build history for API call (last 10 messages)
    const history = conversation.messages.slice(-10).map(m => ({ role: m.role, content: m.content }));

    let reply;

    if (!config.GROQ_API_KEY) {
        // Fallback response when API key not configured
        reply = language === 'tamil'
            ? 'வணக்கம்! நான் உங்கள் AI ஜோதிட ஆலோசகர். உங்கள் கேள்விகளுக்கு பதில் அளிக்க தயாராக உள்ளேன்.'
            : 'Greetings! I am your AI astrology consultant. Please ask me about your horoscope, daily predictions, or any astrology questions.';
    } else {
        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                model: config.GROQ_MODEL,
                messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
                max_tokens: 1024,
                temperature: 0.7,
            },
            { headers: { Authorization: `Bearer ${config.GROQ_API_KEY}`, 'Content-Type': 'application/json' } }
        );
        reply = response.data.choices[0].message.content;
    }

    // Save assistant reply
    conversation.messages.push({ role: 'assistant', content: reply, language });
    await conversation.save();

    return { reply, conversation_id: conversation._id };
}

/**
 * Generate AI-powered prediction for a rasi
 */
async function generatePrediction(rasi, period = 'daily', language = 'english') {
    if (!config.GROQ_API_KEY) {
        return `${period} prediction for ${rasi}: The stars indicate a favourable period ahead. Focus on your well-being and relationships.`;
    }

    const prompt = language === 'tamil'
        ? `${rasi} ராசிக்கு ${period === 'daily' ? 'இன்றைய' : period === 'weekly' ? 'இந்த வாரத்திய' : 'இந்த மாத'} பலன் தமிழில் எழுதவும்.`
        : `Write a ${period} prediction for ${rasi} zodiac sign in Vedic astrology.`;

    const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
            model: config.GROQ_MODEL,
            messages: [{ role: 'system', content: SYSTEM_PROMPT }, { role: 'user', content: prompt }],
            max_tokens: 512,
            temperature: 0.8,
        },
        { headers: { Authorization: `Bearer ${config.GROQ_API_KEY}`, 'Content-Type': 'application/json' } }
    );

    return response.data.choices[0].message.content;
}

module.exports = { chat, generatePrediction };
