'use strict';

const nodemailer = require('nodemailer');
const config = require('../config');
const { EmailTemplate } = require('../models/Content');

class NotificationService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: config.EMAIL_HOST,
            port: config.EMAIL_PORT,
            secure: config.EMAIL_PORT === 465, // true for 465, false for 587
            auth: {
                user: config.EMAIL_USER,
                pass: config.EMAIL_PASS
            }
        });

        // In severe environments, verify might fail if keys aren't set
        // We suppress the error natively so the app doesn't crash on startup
        if (config.EMAIL_USER) {
            this.transporter.verify().catch(console.warn);
        }
    }

    async sendEmail(to, subject, html) {
        if (!config.EMAIL_USER) {
            console.log(`[Notification Stub] Would send email to ${to} with subject: ${subject}`);
            return { preview: true, to, subject };
        }

        return await this.transporter.sendMail({
            from: `"AI Astrology" <${config.EMAIL_FROM}>`,
            to,
            subject,
            html
        });
    }

    async sendTemplateEmail(to, templateCategory, variables = {}, language = 'english') {
        // Attempt to fetch from CMS
        const template = await EmailTemplate.findOne({ category: templateCategory });

        if (!template) {
            throw new Error(`Template not found for category: ${templateCategory}`);
        }

        let rawSubject = language === 'tamil' && template.subject_tamil ? template.subject_tamil : template.subject;
        let rawBody = language === 'tamil' && template.body_tamil ? template.body_tamil : template.body;

        // Replace variables (e.g., {name} -> 'John')
        for (const [key, value] of Object.entries(variables)) {
            const regex = new RegExp(`{${key}}`, 'g');
            rawBody = rawBody.replace(regex, value);
            rawSubject = rawSubject.replace(regex, value);
        }

        return this.sendEmail(to, rawSubject, rawBody);
    }
}

module.exports = new NotificationService();
