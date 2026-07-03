const express = require('express');
const ratesController = require('../controllers/rates.controller');
const { authMiddleware, requireAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', authMiddleware, requireAdmin, ratesController.createRate);
router.get('/', ratesController.getAllRates);
router.get('/:rateId', ratesController.getRate);

module.exports = router;
