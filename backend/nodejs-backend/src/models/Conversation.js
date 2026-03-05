'use strict';

const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
    content: { type: String, required: true },
    language: { type: String, enum: ['tamil', 'english'], default: 'english' },
    metadata: mongoose.Schema.Types.Mixed,
}, { timestamps: { createdAt: 'timestamp' }, _id: false });

const ConversationSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    platform: { type: String, enum: ['web', 'android', 'telegram', 'whatsapp', 'instagram', 'messenger'], default: 'web' },
    messages: [MessageSchema],
    context: { type: mongoose.Schema.Types.Mixed, default: {} },
    is_active: { type: Boolean, default: true },
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('Conversation', ConversationSchema);
