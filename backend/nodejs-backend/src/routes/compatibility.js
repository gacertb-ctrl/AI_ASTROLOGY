'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/compatibilityController');

router.post('/check', ctrl.check);
router.get('/poruthams', ctrl.poruthams);

module.exports = router;
