'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/horoscopeController');
const { verifyToken } = require('../middleware/auth');

router.post('/generate', ctrl.generate);
router.get('/transit/:rasi', ctrl.transit);
router.get('/user/:userId', verifyToken, ctrl.getByUser);
router.get('/rasi/:rasiName', ctrl.rasiInfo);

module.exports = router;
