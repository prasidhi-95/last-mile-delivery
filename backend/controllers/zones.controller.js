const Zone = require('../models/Zone');
const { validateZone } = require('../utils/validators');
const logger = require('../utils/logger');

class ZoneController {
  async createZone(req, res) {
    try {
      const { error, value } = validateZone(req.body);

      if (error) {
        return res.status(400).json({ message: error.message });
      }

      const existingZone = await Zone.findByName(value.name);

      if (existingZone) {
        return res.status(409).json({ message: 'Zone already exists' });
      }

      const zone = await Zone.create(value);

      logger.info('Zone created', { zoneId: zone.id, name: zone.name });

      res.status(201).json({
        message: 'Zone created successfully',
        zone,
      });
    } catch (error) {
      logger.error('Create zone error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getZone(req, res) {
    try {
      const zone = await Zone.findById(req.params.zoneId);

      if (!zone) {
        return res.status(404).json({ message: 'Zone not found' });
      }

      res.json(zone);
    } catch (error) {
      logger.error('Get zone error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getAllZones(req, res) {
    try {
      const zones = await Zone.findAll();

      res.json(zones);
    } catch (error) {
      logger.error('Get all zones error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new ZoneController();
