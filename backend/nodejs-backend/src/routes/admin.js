'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/adminController');
const { verifyToken, requireRole } = require('../middleware/auth');

// All admin routes are protected and require the 'admin' role
router.use(verifyToken, requireRole('admin'));

router.get('/users', ctrl.getUsers);
router.patch('/users/:id/status', ctrl.updateUserStatus);
router.post('/users/bulk-update', ctrl.bulkUpdateUsers);
router.post('/users/bulk-delete', ctrl.bulkDeleteUsers);
router.get('/stats', ctrl.getSystemStats);

module.exports = router;
