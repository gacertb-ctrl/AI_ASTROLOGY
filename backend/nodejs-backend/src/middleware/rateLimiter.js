'use strict';

const rateLimit = require('express-rate-limit');

exports.general = rateLimit({
    windowMs: 15 * 60 * 1000,   // 15 minutes
    max: 300,
    message: { success: false, error: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
});

exports.auth = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: { success: false, error: 'Too many auth attempts, please try again in 15 minutes.' },
});

exports.ai = rateLimit({
    windowMs: 60 * 1000,  // 1 minute
    max: 10,
    message: { success: false, error: 'AI request limit reached. Please wait a minute.' },
});
