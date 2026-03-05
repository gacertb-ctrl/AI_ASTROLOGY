'use strict';

const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['push', 'email', 'sms'], required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['pending', 'sent', 'failed', 'read'], default: 'pending' },
    data: mongoose.Schema.Types.Mixed,
    scheduled_at: Date,
    sent_at: Date,
    read_at: Date,
}, { timestamps: { createdAt: 'created_at' } });

module.exports = mongoose.model('Notification', NotificationSchema);
