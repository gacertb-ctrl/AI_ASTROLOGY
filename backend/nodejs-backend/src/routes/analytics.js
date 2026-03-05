'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/analyticsController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Tracking is for all authenticated users
router.post('/track', verifyToken, ctrl.trackEvent);

// Dashboard is only for admins
router.get('/dashboard', verifyToken, requireRole('admin'), ctrl.getDashboard);

module.exports = router;
