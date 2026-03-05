'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/cmsController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Public endpoints
router.get('/festivals', ctrl.getFestivals);
router.get('/pages', ctrl.getPages);
router.get('/pages/:slug', ctrl.getPageBySlug);

// Protected Admin endpoints
const adminCheck = [verifyToken, requireRole('admin')];
router.post('/festivals', ...adminCheck, ctrl.createFestival);
router.delete('/festivals/:id', ...adminCheck, ctrl.deleteFestival);

router.get('/templates', ...adminCheck, ctrl.getTemplates);
router.post('/templates', ...adminCheck, ctrl.createTemplate);

router.post('/pages', ...adminCheck, ctrl.createPage);

router.get('/stats', ...adminCheck, ctrl.getStats);

module.exports = router;
