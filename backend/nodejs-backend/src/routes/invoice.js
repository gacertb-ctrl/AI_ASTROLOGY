'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/invoiceController');
const { verifyToken } = require('../middleware/auth');

// Download invoice HTML corresponding to a specific Payment ID
router.get('/:paymentId', verifyToken, ctrl.getInvoice);

module.exports = router;
