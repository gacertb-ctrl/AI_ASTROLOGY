'use strict';

const { Festival, EmailTemplate, ContentPage } = require('../models/Content');

// ==================== FESTIVALS ====================
exports.getFestivals = async (req, res, next) => {
    try {
        const { type, year } = req.query;
        const filter = {};
        if (type) filter.type = type;
        if (year) filter.date = { $regex: `^${year}` };
        const items = await Festival.find(filter).sort({ date: 1 });
        res.json({ success: true, total: items.length, data: items });
    } catch (err) { next(err); }
};

exports.createFestival = async (req, res, next) => {
    try {
        const item = await Festival.create(req.body);
        res.status(201).json({ success: true, data: item });
    } catch (err) { next(err); }
};

exports.deleteFestival = async (req, res, next) => {
    try {
        const item = await Festival.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).json({ success: false, error: 'Festival not found' });
        res.json({ success: true, message: 'Deleted successfully' });
    } catch (err) { next(err); }
};

// ==================== TEMPLATES ====================
exports.getTemplates = async (req, res, next) => {
    try {
        const filter = req.query.category ? { category: req.query.category } : {};
        const items = await EmailTemplate.find(filter);
        res.json({ success: true, total: items.length, data: items });
    } catch (err) { next(err); }
};

exports.createTemplate = async (req, res, next) => {
    try {
        const item = await EmailTemplate.create(req.body);
        res.status(201).json({ success: true, data: item });
    } catch (err) { next(err); }
};

// ==================== PAGES ====================
exports.getPages = async (req, res, next) => {
    try {
        const filter = req.query.published ? { published: req.query.published === 'true' } : {};
        const items = await ContentPage.find(filter);
        res.json({ success: true, total: items.length, data: items });
    } catch (err) { next(err); }
};

exports.getPageBySlug = async (req, res, next) => {
    try {
        const item = await ContentPage.findOne({ slug: req.params.slug });
        if (!item) return res.status(404).json({ success: false, error: 'Page not found' });
        res.json({ success: true, data: item });
    } catch (err) { next(err); }
};

exports.createPage = async (req, res, next) => {
    try {
        const item = await ContentPage.create(req.body);
        res.status(201).json({ success: true, data: item });
    } catch (err) { next(err); }
};

// ==================== STATS ====================
exports.getStats = async (req, res, next) => {
    try {
        const [totalFests, totalTemplates, totalPages] = await Promise.all([
            Festival.countDocuments(),
            EmailTemplate.countDocuments(),
            ContentPage.countDocuments()
        ]);
        res.json({
            success: true,
            data: {
                festivals: totalFests,
                templates: totalTemplates,
                pages: totalPages
            }
        });
    } catch (err) { next(err); }
};
