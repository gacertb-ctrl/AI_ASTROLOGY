'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/paymentController');
const { verifyToken } = require('../middleware/auth');

router.post('/initiate', verifyToken, ctrl.initiate);
router.post('/verify', verifyToken, ctrl.verify);
router.get('/history', verifyToken, ctrl.history);

module.exports = router;
