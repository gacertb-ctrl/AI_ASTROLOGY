'use strict';

const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    astrologer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    scheduled_at: { type: Date, required: true },
    duration: { type: Number, default: 30 },   // minutes
    type: { type: String, enum: ['video', 'audio', 'chat'], required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled', 'no_show'], default: 'pending' },
    payment_status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
    payment_id: String,
    amount: { type: Number, default: 0 },
    currency: { type: String, default: 'INR' },
    notes: String,
    meeting_link: String,
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('Appointment', AppointmentSchema);
