'use strict';

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');

exports.verifyToken = async (req, res, next) => {
    try {
        const auth = req.headers.authorization;
        if (!auth || !auth.startsWith('Bearer '))
            return res.status(401).json({ success: false, error: 'No token provided' });
        const token = auth.split(' ')[1];
        const decoded = jwt.verify(token, config.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        if (!req.user || !req.user.is_active)
            return res.status(401).json({ success: false, error: 'User not found or inactive' });
        next();
    } catch {
        res.status(401).json({ success: false, error: 'Invalid or expired token' });
    }
};

exports.requireRole = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user?.role))
        return res.status(403).json({ success: false, error: 'Insufficient permissions' });
    next();
};
