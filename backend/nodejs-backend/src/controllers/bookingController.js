'use strict';

const Appointment = require('../models/Appointment');

// POST /api/booking/create
exports.create = async (req, res, next) => {
    try {
        const { astrologer_id, scheduled_at, duration = 30, type } = req.body;
        if (!astrologer_id || !scheduled_at || !type)
            return res.status(400).json({ success: false, error: 'astrologer_id, scheduled_at, type required' });

        const appointment = await Appointment.create({
            user_id: req.user._id, astrologer_id, scheduled_at: new Date(scheduled_at), duration, type,
        });
        res.status(201).json({ success: true, data: appointment });
    } catch (err) { next(err); }
};

// GET /api/booking/my
exports.myAppointments = async (req, res, next) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const filter = { user_id: req.user._id };
        if (status) filter.status = status;
        const appointments = await Appointment.find(filter)
            .sort({ scheduled_at: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit))
            .populate('astrologer_id', 'profile.name email');
        const total = await Appointment.countDocuments(filter);
        res.json({ success: true, total, page: parseInt(page), data: appointments });
    } catch (err) { next(err); }
};

// GET /api/booking/:id
exports.getById = async (req, res, next) => {
    try {
        const a = await Appointment.findById(req.params.id).populate('astrologer_id user_id', 'profile.name email');
        if (!a) return res.status(404).json({ success: false, error: 'Appointment not found' });
        res.json({ success: true, data: a });
    } catch (err) { next(err); }
};

// PATCH /api/booking/:id/cancel
exports.cancel = async (req, res, next) => {
    try {
        const a = await Appointment.findOneAndUpdate(
            { _id: req.params.id, user_id: req.user._id, status: { $in: ['pending', 'confirmed'] } },
            { status: 'cancelled' }, { new: true }
        );
        if (!a) return res.status(404).json({ success: false, error: 'Appointment not found or cannot be cancelled' });
        res.json({ success: true, data: a });
    } catch (err) { next(err); }
};
