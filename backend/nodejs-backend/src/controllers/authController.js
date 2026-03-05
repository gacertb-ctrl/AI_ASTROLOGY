'use strict';

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');

const signToken = (id) => jwt.sign({ id }, config.JWT_SECRET, { expiresIn: config.JWT_EXPIRES_IN });
const signRefresh = (id) => jwt.sign({ id }, config.JWT_REFRESH_SECRET, { expiresIn: '30d' });

// POST /api/auth/register
exports.register = async (req, res, next) => {
    try {
        const { email, password, name, phone } = req.body;
        if (await User.findOne({ email })) return res.status(409).json({ success: false, error: 'Email already registered' });

        const user = await User.create({
            email,
            password_hash: password, // hashed by pre-save hook
            phone,
            profile: name ? { name } : undefined,
        });

        const token = signToken(user._id);
        res.status(201).json({ success: true, token, data: user });
    } catch (err) { next(err); }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).select('+password_hash');
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }
        if (!user.is_active) return res.status(403).json({ success: false, error: 'Account is deactivated' });

        user.last_login = new Date();
        const refresh = signRefresh(user._id);
        user.refresh_token = refresh;
        await user.save({ validateBeforeSave: false });

        const token = signToken(user._id);
        res.json({ success: true, token, refresh_token: refresh, data: user });
    } catch (err) { next(err); }
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
    res.json({ success: true, data: req.user });
};

// POST /api/auth/refresh
exports.refreshToken = async (req, res, next) => {
    try {
        const { refresh_token } = req.body;
        if (!refresh_token) return res.status(400).json({ success: false, error: 'Refresh token required' });
        const decoded = jwt.verify(refresh_token, config.JWT_REFRESH_SECRET);
        const user = await User.findById(decoded.id);
        if (!user || user.refresh_token !== refresh_token) return res.status(401).json({ success: false, error: 'Invalid refresh token' });
        res.json({ success: true, token: signToken(user._id) });
    } catch (err) { next(err); }
};

// POST /api/auth/logout
exports.logout = async (req, res, next) => {
    try {
        await User.findByIdAndUpdate(req.user._id, { refresh_token: null });
        res.json({ success: true, message: 'Logged out successfully' });
    } catch (err) { next(err); }
};

// PATCH /api/auth/profile
exports.updateProfile = async (req, res, next) => {
    try {
        const { name, phone, birth_date, birth_time, birth_place, language, gender, avatar } = req.body;
        const update = {};
        if (phone) update.phone = phone;
        if (name || birth_date || birth_time || birth_place || language || gender || avatar) {
            update.profile = { ...req.user.profile?.toObject(), name, birth_date, birth_time, birth_place, language, gender, avatar };
        }
        const user = await User.findByIdAndUpdate(req.user._id, update, { new: true, runValidators: true });
        res.json({ success: true, data: user });
    } catch (err) { next(err); }
};
