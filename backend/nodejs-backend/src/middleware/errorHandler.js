'use strict';

const config = require('../config');

// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
    console.error('[Error]', err.message);

    // Mongoose validation errors
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ success: false, error: 'Validation error', details: errors });
    }

    // Mongoose cast (invalid ObjectId)
    if (err.name === 'CastError') {
        return res.status(400).json({ success: false, error: `Invalid ${err.path}: ${err.value}` });
    }

    // MongoDB duplicate key
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return res.status(409).json({ success: false, error: `${field} already exists` });
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({ success: false, error: 'Invalid token' });
    }

    // Default
    const status = err.status || err.statusCode || 500;
    const message = config.NODE_ENV === 'production' ? 'Internal server error' : err.message;
    res.status(status).json({ success: false, error: message });
};
