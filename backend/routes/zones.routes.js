const express = require('express');
const zonesController = require('../controllers/zones.controller');
const { authMiddleware, requireAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', authMiddleware, requireAdmin, zonesController.createZone);
router.get('/', zonesController.getAllZones);
router.get('/:zoneId', zonesController.getZone);

module.exports = router;
