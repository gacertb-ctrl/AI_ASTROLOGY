'use strict';

const aiSvc = require('../services/aiService');

// POST /api/ai/chat
exports.chat = async (req, res, next) => {
    try {
        const { message, language = 'english', conversation_id } = req.body;
        if (!message) return res.status(400).json({ success: false, error: 'message is required' });
        const result = await aiSvc.chat(req.user._id, message, language, conversation_id);
        res.json({ success: true, data: result });
    } catch (err) { next(err); }
};
