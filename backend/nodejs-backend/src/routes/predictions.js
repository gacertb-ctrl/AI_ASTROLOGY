'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/predictionController');

router.get('/daily/:rasi', ctrl.daily);
router.get('/weekly/:rasi', ctrl.weekly);
router.get('/monthly/:rasi', ctrl.monthly);
router.get('/all-rasis/daily', ctrl.allRasis);
router.get('/ai/:rasi', ctrl.aiPrediction);

module.exports = router;
