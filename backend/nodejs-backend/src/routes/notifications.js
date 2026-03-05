'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/notificationController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Notifications can be triggered by admins or internally mostly
router.use(verifyToken, requireRole('admin'));

router.post('/email', ctrl.sendEmail);
router.post('/template', ctrl.sendTemplateEmail);
router.post('/sms', ctrl.sendSms);
router.post('/push', ctrl.sendPush);

module.exports = router;
