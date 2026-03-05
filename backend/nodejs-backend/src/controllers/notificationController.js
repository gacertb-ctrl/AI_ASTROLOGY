'use strict';

const notificationSvc = require('../services/notificationService');

// POST /api/v1/notifications/email
exports.sendEmail = async (req, res, next) => {
    try {
        const { to, subject, html } = req.body;
        if (!to || !subject || !html) {
            return res.status(400).json({ success: false, error: 'to, subject, html required' });
        }

        const result = await notificationSvc.sendEmail(to, subject, html);
        res.json({ success: true, message: 'Email queued/sent', data: result });
    } catch (err) { next(err); }
};

// POST /api/v1/notifications/template
exports.sendTemplateEmail = async (req, res, next) => {
    try {
        const { to, category, variables, language } = req.body;
        if (!to || !category) {
            return res.status(400).json({ success: false, error: 'to and category required' });
        }

        const result = await notificationSvc.sendTemplateEmail(to, category, variables || {}, language || 'english');
        res.json({ success: true, message: 'Template email queued/sent', data: result });
    } catch (err) { next(err); }
};

// POST /api/v1/notifications/sms (Stub)
exports.sendSms = async (req, res, next) => {
    try {
        const { phone, message } = req.body;
        console.log(`[SMS Stub] Would send to ${phone}: ${message}`);
        res.json({ success: true, message: 'SMS logic currently stubbed', data: { phone, preview: true } });
    } catch (err) { next(err); }
};

// POST /api/v1/notifications/push (Stub)
exports.sendPush = async (req, res, next) => {
    try {
        const { user_id, title, body } = req.body;
        console.log(`[Push Stub] Would push to user ${user_id}: ${title}`);
        res.json({ success: true, message: 'Push logic currently stubbed', data: { user_id, title, preview: true } });
    } catch (err) { next(err); }
};
