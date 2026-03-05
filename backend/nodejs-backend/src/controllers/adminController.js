'use strict';

const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Payment = require('../models/Payment');

// GET /api/v1/admin/users
exports.getUsers = async (req, res, next) => {
    try {
        const { role, is_active, page = 1, limit = 20 } = req.query;
        const filter = {};
        if (role) filter.role = role;
        if (is_active !== undefined) filter.is_active = is_active === 'true';

        const users = await User.find(filter)
            .sort({ created_at: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        const total = await User.countDocuments(filter);

        res.json({ success: true, total, page: parseInt(page), data: users });
    } catch (err) { next(err); }
};

// PATCH /api/v1/admin/users/:id/status
exports.updateUserStatus = async (req, res, next) => {
    try {
        const { is_active } = req.body;
        if (is_active === undefined) return res.status(400).json({ success: false, error: 'is_active is required' });

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { is_active },
            { new: true, runValidators: true }
        );

        if (!user) return res.status(404).json({ success: false, error: 'User not found' });

        res.json({ success: true, data: user });
    } catch (err) { next(err); }
};

// GET /api/v1/admin/stats
exports.getSystemStats = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const astrologers = await User.countDocuments({ role: 'astrologer' });
        const totalBookings = await Appointment.countDocuments();

        // Aggregate total revenue
        const revenueStats = await Payment.aggregate([
            { $match: { status: 'completed' } },
            { $group: { _id: null, totalRevenue: { $sum: '$amount' } } }
        ]);
        const totalRevenue = revenueStats.length > 0 ? revenueStats[0].totalRevenue : 0;

        res.json({
            success: true,
            data: {
                users: { total: totalUsers, astrologers },
                bookings: { total: totalBookings },
                revenue: { total: totalRevenue, currency: 'INR' }
            }
        });
    } catch (err) { next(err); }
};

// POST /api/v1/admin/users/bulk-update
exports.bulkUpdateUsers = async (req, res, next) => {
    try {
        const { user_ids, update_data } = req.body;
        if (!user_ids || !Array.isArray(user_ids) || !update_data) {
            return res.status(400).json({ success: false, error: 'user_ids array and update_data required' });
        }

        // Protection logic
        delete update_data.password_hash;
        delete update_data._id;

        const result = await User.updateMany(
            { _id: { $in: user_ids } },
            { $set: update_data }
        );
        res.json({ success: true, message: `Updated ${result.modifiedCount} users`, modified_count: result.modifiedCount });
    } catch (err) { next(err); }
};

// POST /api/v1/admin/users/bulk-delete
exports.bulkDeleteUsers = async (req, res, next) => {
    try {
        const { user_ids } = req.body;
        if (!user_ids || !Array.isArray(user_ids)) {
            return res.status(400).json({ success: false, error: 'user_ids array required' });
        }

        const result = await User.deleteMany({ _id: { $in: user_ids } });
        res.json({ success: true, message: `Deleted ${result.deletedCount} users`, deleted_count: result.deletedCount });
    } catch (err) { next(err); }
};
