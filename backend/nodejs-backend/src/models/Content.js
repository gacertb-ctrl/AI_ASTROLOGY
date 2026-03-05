'use strict';

const mongoose = require('mongoose');

const FestivalSchema = new mongoose.Schema({
    name: { type: String, required: true },
    name_tamil: { type: String, required: true },
    date: { type: String, required: true }, // Format YYYY-MM-DD
    type: { type: String, enum: ['harvest', 'cultural', 'religious'], required: true },
    description: { type: String },
    description_tamil: { type: String },
    significance: { type: String },
    rituals: [{ type: String }],
    image_url: { type: String }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

const EmailTemplateSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    subject: { type: String, required: true },
    subject_tamil: { type: String },
    body: { type: String, required: true },
    body_tamil: { type: String },
    variables: [{ type: String }], // Array of variable names, e.g., ['name', 'reset_code']
    category: { type: String, enum: ['welcome', 'notification', 'payment', 'booking'], required: true }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

const ContentPageSchema = new mongoose.Schema({
    title: { type: String, required: true },
    title_tamil: { type: String },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    content_tamil: { type: String },
    meta_description: { type: String },
    published: { type: Boolean, default: false }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = {
    Festival: mongoose.model('Festival', FestivalSchema),
    EmailTemplate: mongoose.model('EmailTemplate', EmailTemplateSchema),
    ContentPage: mongoose.model('ContentPage', ContentPageSchema)
};
