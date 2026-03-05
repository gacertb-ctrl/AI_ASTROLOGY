'use strict';

const compatSvc = require('../services/compatibility');

// POST /api/compatibility/check
exports.check = (req, res, next) => {
    try {
        const { boy_nakshatra, boy_rasi, girl_nakshatra, girl_rasi } = req.body;
        if (!boy_nakshatra || !boy_rasi || !girl_nakshatra || !girl_rasi)
            return res.status(400).json({ success: false, error: 'All four fields required: boy_nakshatra, boy_rasi, girl_nakshatra, girl_rasi' });
        res.json({ success: true, data: compatSvc.calculateCompatibility(boy_nakshatra, boy_rasi, girl_nakshatra, girl_rasi) });
    } catch (err) {
        if (err.message.startsWith('Invalid nakshatra')) return res.status(400).json({ success: false, error: err.message });
        next(err);
    }
};

// GET /api/compatibility/poruthams
exports.poruthams = (req, res) => {
    res.json({
        success: true, total: 10, data: [
            { name: 'நாள் பொருத்தம்', english: 'Dina Porutham', importance: 'மிக முக்கியம்' },
            { name: 'கண பொருத்தம்', english: 'Gana Porutham', importance: 'முக்கியம்' },
            { name: 'மகேந்திர பொருத்தம்', english: 'Mahendra Porutham', importance: 'முக்கியம்' },
            { name: 'ஸ்திரீ தீர்க்க பொருத்தம்', english: 'Stree Deergha Porutham', importance: 'மிக முக்கியம்' },
            { name: 'யோனி பொருத்தம்', english: 'Yoni Porutham', importance: 'முக்கியம்' },
            { name: 'ராசி பொருத்தம்', english: 'Rasi Porutham', importance: 'முக்கியம்' },
            { name: 'ராசியாதிபதி பொருத்தம்', english: 'Rasiyathipathi Porutham', importance: 'சராசரி' },
            { name: 'வஸ்ய பொருத்தம்', english: 'Vasya Porutham', importance: 'சராசரி' },
            { name: 'ரஜ்ஜு பொருத்தம்', english: 'Rajju Porutham', importance: 'மிக முக்கியம்' },
            { name: 'வேத பொருத்தம்', english: 'Vedha Porutham', importance: 'மிக முக்கியம்' },
        ]
    });
};
