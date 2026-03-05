'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/bookingController');
const { verifyToken } = require('../middleware/auth');

router.post('/create', verifyToken, ctrl.create);
router.get('/my', verifyToken, ctrl.myAppointments);
router.get('/:id', verifyToken, ctrl.getById);
router.patch('/:id/cancel', verifyToken, ctrl.cancel);

module.exports = router;
