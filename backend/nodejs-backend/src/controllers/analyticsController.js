'use strict';

const EventTrack = require('../models/EventTrack');
const Payment = require('../models/Payment');

// POST /api/v1/analytics/track
exports.trackEvent = async (req, res, next) => {
    try {
        const { event_type, event_name, metadata = {} } = req.body;
        if (!event_type || !event_name)
            return res.status(400).json({ success: false, error: 'event_type and event_name are required' });

        const track = await EventTrack.create({
            user_id: req.user._id,
            event_type,
            event_name,
            metadata
        });

        res.json({ success: true, message: 'Event tracked successfully', event_id: track._id });
    } catch (err) { next(err); }
};

// GET /api/v1/analytics/dashboard
exports.getDashboard = async (req, res, next) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        // 1. User engagement
        const activeUsers7d = await EventTrack.distinct('user_id', { timestamp: { $gte: sevenDaysAgo } });

        // 2. Feature usage limits to last 7 days for speed
        const featureUsage = await EventTrack.aggregate([
            { $match: { event_type: 'feature_use', timestamp: { $gte: sevenDaysAgo } } },
            { $group: { _id: '$event_name', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        // 3. Revenue aggregates
        const revenueStats = await Payment.aggregate([
            { $match: { status: 'completed' } },
            { $group: { _id: null, totalRevenue: { $sum: '$amount' } } }
        ]);
        const totalRevenue = revenueStats.length > 0 ? revenueStats[0].totalRevenue : 0;

        // 4. Funnel stats
        const pageViews = await EventTrack.countDocuments({ event_type: 'page_view' });
        const signups = await EventTrack.countDocuments({ event_type: 'signup' });
        const bookings = await EventTrack.countDocuments({ event_type: 'booking' });

        res.json({
            success: true,
            data: {
                engagement: { active_users_7d: activeUsers7d.length },
                top_features: featureUsage.map(f => ({ feature: f._id, count: f.count })),
                revenue: { total: totalRevenue, currency: 'INR' },
                funnel: {
                    visitors: pageViews,
                    signups,
                    bookings,
                    conversion_rate: pageViews > 0 ? parseFloat(((bookings / pageViews) * 100).toFixed(2)) : 0
                }
            }
        });

    } catch (err) { next(err); }
};
