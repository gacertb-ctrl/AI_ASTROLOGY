'use strict';

const panchangamSvc = require('../services/panchangam');

// GET /api/panchangam/today
exports.today = (req, res, next) => {
    try {
        const lat = parseFloat(req.query.latitude) || 13.0827;
        const lon = parseFloat(req.query.longitude) || 80.2707;
        const tz = req.query.timezone || 'Asia/Kolkata';
        res.json({ success: true, data: panchangamSvc.calculatePanchangam(new Date(), lat, lon, tz) });
    } catch (err) { next(err); }
};

// POST /api/panchangam/calculate
exports.calculate = (req, res, next) => {
    try {
        const { date, latitude = 13.0827, longitude = 80.2707, timezone = 'Asia/Kolkata' } = req.body;
        res.json({ success: true, data: panchangamSvc.calculatePanchangam(date ? new Date(date) : new Date(), latitude, longitude, timezone) });
    } catch (err) { next(err); }
};

// GET /api/panchangam/month/:year/:month
exports.month = (req, res, next) => {
    try {
        const year = parseInt(req.params.year), month = parseInt(req.params.month);
        if (month < 1 || month > 12) return res.status(400).json({ success: false, error: 'Invalid month' });
        const lat = parseFloat(req.query.latitude) || 13.0827;
        const lon = parseFloat(req.query.longitude) || 80.2707;
        const tz = req.query.timezone || 'Asia/Kolkata';
        const days = new Date(year, month, 0).getDate();
        const data = Array.from({ length: days }, (_, i) => panchangamSvc.calculatePanchangam(new Date(year, month - 1, i + 1), lat, lon, tz));
        res.json({ success: true, year, month, data });
    } catch (err) { next(err); }
};

// GET /api/panchangam/auspicious-days
exports.auspiciousDays = (req, res, next) => {
    try {
        const { start_date, end_date } = req.query;
        if (!start_date || !end_date) return res.status(400).json({ success: false, error: 'start_date and end_date required' });
        const lat = parseFloat(req.query.latitude) || 13.0827;
        const lon = parseFloat(req.query.longitude) || 80.2707;
        const tz = req.query.timezone || 'Asia/Kolkata';
        const result = [], cur = new Date(start_date), end = new Date(end_date);
        while (cur <= end) {
            const p = panchangamSvc.calculatePanchangam(new Date(cur), lat, lon, tz);
            if (p.auspicious) result.push({ date: p.date, weekday: p.weekday, nakshatra: p.nakshatra.name, tithi: p.tithi.name, special_notes: p.special_notes });
            cur.setDate(cur.getDate() + 1);
        }
        res.json({ success: true, count: result.length, data: result });
    } catch (err) { next(err); }
};
