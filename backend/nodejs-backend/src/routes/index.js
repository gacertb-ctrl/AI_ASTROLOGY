'use strict';

const router = require('express').Router();

router.use('/auth', require('./auth'));
router.use('/panchangam', require('./panchangam'));
router.use('/horoscope', require('./horoscope'));
router.use('/compatibility', require('./compatibility'));
router.use('/predictions', require('./predictions'));
router.use('/ai', require('./ai'));
router.use('/booking', require('./booking'));
router.use('/payment', require('./payment'));
router.use('/admin', require('./admin'));
router.use('/analytics', require('./analytics'));
router.use('/cms', require('./cms'));
router.use('/invoice', require('./invoice'));
router.use('/notifications', require('./notifications'));

module.exports = router;
