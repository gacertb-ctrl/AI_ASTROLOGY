'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/panchangamController');

router.get('/today', ctrl.today);
router.post('/calculate', ctrl.calculate);
router.get('/month/:year/:month', ctrl.month);
router.get('/auspicious-days', ctrl.auspiciousDays);

module.exports = router;
