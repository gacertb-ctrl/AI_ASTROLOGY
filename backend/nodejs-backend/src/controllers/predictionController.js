'use strict';

const { RASIS } = require('../services/panchangam');
const aiSvc = require('../services/aiService');

const englishToTamilRasi = {
    'mesham': 'மேஷம்',
    'rishabam': 'ரிஷபம்',
    'mithunam': 'மிதுனம்',
    'kadagam': 'கடகம்',
    'simmam': 'சிம்மம்',
    'kanni': 'கன்னி',
    'thulaam': 'துலாம்',
    'viruchigam': 'விருச்சிகம்',
    'dhanusu': 'தனுசு',
    'magaram': 'மகரம்',
    'kumbam': 'கும்பம்',
    'meenam': 'மீனம்',
    // Alternative spellings
    'thulam': 'துலாம்',
    'viruchikam': 'விருச்சிகம்',
    'makaram': 'மகரம்'
};

function getTamilRasi(rasiInput) {
    if (!rasiInput) return null;
    const lowerInput = String(rasiInput).toLowerCase();
    return englishToTamilRasi[lowerInput] || rasiInput;
}

function dailyPalan(rasi, date) {
    return { rasi, date: date.toISOString().split('T')[0], overall: 'இன்று உங்களுக்கு நல்ல நாள். புதிய வாய்ப்புகள் கிடைக்கும்.', career: 'தொழிலில் முன்னேற்றம் உண்டாகும்.', finance: 'பண வரவு சிறப்பாக இருக்கும்.', health: 'உடல்நலம் நன்றாக இருக்கும்.', relationship: 'குடும்பத்தில் மகிழ்ச்சி நிலவும்.', lucky_color: 'பச்சை', lucky_number: 7, lucky_time: 'காலை 10:00 - 12:00' };
}
function weeklyPalan(rasi, weekStart) {
    return { rasi, week_start: weekStart.toISOString().split('T')[0], overall: 'இந்த வாரம் சாதகமான வாரமாக அமையும்.', highlights: ['புதிய வாய்ப்புகள்', 'குடும்பத்தில் மகிழ்ச்சி', 'தொழிலில் முன்னேற்றம்'], challenges: ['சிறு பொருளாதார சவால்கள்', 'உடல்நலத்தில் கவனம்'], advice: 'பொறுமையாக செயல்படுங்கள்.' };
}
function monthlyPalan(rasi, month, year) {
    return { rasi, month, year, overall: 'கலவையான பலன்களை தரும்.', career: 'நல்ல வாய்ப்புகள் கிடைக்கும்.', finance: 'பண வரவு சீராக இருக்கும்.', health: 'உடல்நலத்தில் கவனம் தேவை.', relationship: 'உறவுகளில் புரிதல் அதிகரிக்கும்.', important_dates: ['5', '12', '18', '25'], remedies: ['வெள்ளிக்கிழமை கோவில் செல்லுங்கள்'] };
}

// GET /api/predictions/daily/:rasi
exports.daily = (req, res, next) => {
    try {
        const inputRasi = decodeURIComponent(req.params.rasi);
        const rasi = getTamilRasi(inputRasi);
        if (!RASIS.includes(rasi)) return res.status(400).json({ success: false, error: 'Invalid rasi' });
        res.json({ success: true, data: dailyPalan(rasi, req.query.date ? new Date(req.query.date) : new Date()) });
    } catch (err) { next(err); }
};

// GET /api/predictions/weekly/:rasi
exports.weekly = (req, res, next) => {
    try {
        const inputRasi = decodeURIComponent(req.params.rasi);
        const rasi = getTamilRasi(inputRasi);
        if (!RASIS.includes(rasi)) return res.status(400).json({ success: false, error: 'Invalid rasi' });
        const today = new Date(), ws = new Date(today);
        ws.setDate(today.getDate() - ((today.getDay() + 6) % 7));
        res.json({ success: true, data: weeklyPalan(rasi, ws) });
    } catch (err) { next(err); }
};

// GET /api/predictions/monthly/:rasi
exports.monthly = (req, res, next) => {
    try {
        const inputRasi = decodeURIComponent(req.params.rasi);
        const rasi = getTamilRasi(inputRasi);
        if (!RASIS.includes(rasi)) return res.status(400).json({ success: false, error: 'Invalid rasi' });
        const today = new Date();
        const month = parseInt(req.query.month) || today.getMonth() + 1;
        const year = parseInt(req.query.year) || today.getFullYear();
        if (month < 1 || month > 12) return res.status(400).json({ success: false, error: 'Invalid month' });
        res.json({ success: true, data: monthlyPalan(rasi, month, year) });
    } catch (err) { next(err); }
};

// GET /api/predictions/all-rasis/daily
exports.allRasis = (req, res, next) => {
    try {
        const date = req.query.date ? new Date(req.query.date) : new Date();
        res.json({ success: true, date: date.toISOString().split('T')[0], data: RASIS.map(r => dailyPalan(r, date)) });
    } catch (err) { next(err); }
};

// GET /api/predictions/ai/:rasi   (AI-powered prediction)
exports.aiPrediction = async (req, res, next) => {
    try {
        const inputRasi = decodeURIComponent(req.params.rasi);
        const rasi = getTamilRasi(inputRasi);
        const period = req.query.period || 'daily';
        const lang = req.query.language || 'english';
        if (!RASIS.includes(rasi)) return res.status(400).json({ success: false, error: 'Invalid rasi' });
        const prediction = await aiSvc.generatePrediction(rasi, period, lang);
        res.json({ success: true, data: { rasi, period, prediction } });
    } catch (err) { next(err); }
};
