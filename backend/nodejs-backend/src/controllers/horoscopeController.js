'use strict';

const horoscopeSvc = require('../services/horoscope');
const Horoscope = require('../models/Horoscope');
const { RASIS } = require('../services/panchangam');

const RASI_INFO = {
    'மேஷம்': { english: 'Aries', element: 'Fire', lord: 'செவ்வாய்', characteristics: ['துணிச்சல்', 'தலைமைத்துவம்', 'சுறுசுறுப்பு'] },
    'ரிஷபம்': { english: 'Taurus', element: 'Earth', lord: 'சுக்ரன்', characteristics: ['நிலைத்தன்மை', 'பொறுமை', 'நம்பகத்தன்மை'] },
    'மிதுனம்': { english: 'Gemini', element: 'Air', lord: 'புதன்', characteristics: ['புத்திசாலித்தனம்', 'தகவல் தொடர்பு', 'பல்துறை'] },
    'கடகம்': { english: 'Cancer', element: 'Water', lord: 'சந்திரன்', characteristics: ['உணர்ச்சிவசம்', 'பாதுகாப்பு', 'கவனிப்பு'] },
    'சிம்மம்': { english: 'Leo', element: 'Fire', lord: 'சூரியன்', characteristics: ['தலைமைத்துவம்', 'தைரியம்', 'தாராள மனம்'] },
    'கன்னி': { english: 'Virgo', element: 'Earth', lord: 'புதன்', characteristics: ['பகுப்பாய்வு', 'நடைமுறை', 'விவரம்'] },
    'துலாம்': { english: 'Libra', element: 'Air', lord: 'சுக்ரன்', characteristics: ['சமநிலை', 'நீதி', 'இணக்கம்'] },
    'விருச்சிகம்': { english: 'Scorpio', element: 'Water', lord: 'செவ்வாய்', characteristics: ['தீவிரம்', 'உணர்ச்சி ஆழம்', 'உறுதி'] },
    'தனுசு': { english: 'Sagittarius', element: 'Fire', lord: 'குரு', characteristics: ['சாகசம்', 'நம்பிக்கை', 'ஞானம்'] },
    'மகரம்': { english: 'Capricorn', element: 'Earth', lord: 'சனி', characteristics: ['ஒழுக்கம்', 'பொறுப்பு', 'லட்சியம்'] },
    'கும்பம்': { english: 'Aquarius', element: 'Air', lord: 'சனி', characteristics: ['புதுமை', 'சுதந்திரம்', 'மனிதாபிமானம்'] },
    'மீனம்': { english: 'Pisces', element: 'Water', lord: 'குரு', characteristics: ['கற்பனை', 'இரக்கம்', 'உள்ளுணர்வு'] },
};

// POST /api/horoscope/generate
exports.generate = async (req, res, next) => {
    try {
        const { birth_date, birth_time, latitude, longitude, timezone = 'Asia/Kolkata', save_to_profile = false } = req.body;
        if (!birth_date || !birth_time || latitude == null || longitude == null)
            return res.status(400).json({ success: false, error: 'birth_date, birth_time, latitude, longitude required' });

        const data = horoscopeSvc.generateBirthChart(new Date(birth_date), birth_time, parseFloat(latitude), parseFloat(longitude), timezone);

        if (save_to_profile && req.user) {
            await Horoscope.findOneAndUpdate(
                { user_id: req.user._id },
                { user_id: req.user._id, birth_chart: data },
                { upsert: true, new: true }
            );
        }
        res.json({ success: true, data });
    } catch (err) { next(err); }
};

// GET /api/horoscope/transit/:rasi
exports.transit = (req, res, next) => {
    try {
        const rasi = decodeURIComponent(req.params.rasi);
        if (!RASIS.includes(rasi)) return res.status(400).json({ success: false, error: 'Invalid rasi' });

        const date = req.query.date ? new Date(req.query.date) : new Date();
        const data = horoscopeSvc.calculateTransits(rasi, date);
        res.json({ success: true, data });
    } catch (err) { next(err); }
};

// GET /api/horoscope/user/:userId
exports.getByUser = async (req, res, next) => {
    try {
        const h = await Horoscope.findOne({ user_id: req.params.userId });
        if (!h) return res.status(404).json({ success: false, error: 'Horoscope not found' });
        res.json({ success: true, data: h });
    } catch (err) { next(err); }
};

// GET /api/horoscope/rasi/:rasiName
exports.rasiInfo = (req, res) => {
    const info = RASI_INFO[decodeURIComponent(req.params.rasiName)];
    if (!info) return res.status(404).json({ success: false, error: 'Rasi not found' });
    res.json({ success: true, rasi: req.params.rasiName, data: info });
};
