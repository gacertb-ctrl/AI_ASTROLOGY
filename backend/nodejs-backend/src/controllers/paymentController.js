'use strict';

const Payment = require('../models/Payment');
const Appointment = require('../models/Appointment');

// POST /api/payment/initiate
exports.initiate = async (req, res, next) => {
    try {
        const { appointment_id, amount, currency = 'INR', gateway = 'razorpay' } = req.body;
        if (!amount) return res.status(400).json({ success: false, error: 'amount required' });

        const payment = await Payment.create({
            user_id: req.user._id,
            appointment_id,
            amount,
            currency,
            gateway,
            gateway_order_id: `ORD_${Date.now()}`, // In prod: call Razorpay/Stripe API here
        });

        res.status(201).json({ success: true, data: { payment_id: payment._id, order_id: payment.gateway_order_id, amount, currency } });
    } catch (err) { next(err); }
};

// POST /api/payment/verify
exports.verify = async (req, res, next) => {
    try {
        const { payment_id, gateway_payment_id, gateway_signature } = req.body;
        const payment = await Payment.findById(payment_id);
        if (!payment) return res.status(404).json({ success: false, error: 'Payment not found' });

        // In production: verify signature with Razorpay SDK
        payment.gateway_payment_id = gateway_payment_id;
        payment.gateway_signature = gateway_signature;
        payment.status = 'completed';
        await payment.save();

        // Update appointment payment status
        if (payment.appointment_id) {
            await Appointment.findByIdAndUpdate(payment.appointment_id, { payment_status: 'completed', payment_id: gateway_payment_id });
        }

        res.json({ success: true, message: 'Payment verified', data: payment });
    } catch (err) { next(err); }
};

// GET /api/payment/history
exports.history = async (req, res, next) => {
    try {
        const payments = await Payment.find({ user_id: req.user._id }).sort({ created_at: -1 }).limit(20);
        res.json({ success: true, data: payments });
    } catch (err) { next(err); }
};
