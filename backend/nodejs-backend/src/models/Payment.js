'use strict';

const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    appointment_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
    gateway: { type: String, enum: ['razorpay', 'stripe', 'manual'], default: 'razorpay' },
    gateway_order_id: String,
    gateway_payment_id: String,
    gateway_signature: String,
    metadata: mongoose.Schema.Types.Mixed,
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('Payment', PaymentSchema);
