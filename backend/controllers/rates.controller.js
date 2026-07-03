const RateCard = require('../models/RateCard');
const { validateRateCard } = require('../utils/validators');
const logger = require('../utils/logger');

class RateController {
  async createRate(req, res) {
    try {
      const { error, value } = validateRateCard(req.body);

      if (error) {
        return res.status(400).json({ message: error.message });
      }

      const rateCard = await RateCard.create(value);

      logger.info('Rate card created', { rateCardId: rateCard.id });

      res.status(201).json({
        message: 'Rate card created successfully',
        rateCard,
      });
    } catch (error) {
      logger.error('Create rate error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getRate(req, res) {
    try {
      const rateCard = await RateCard.findById(req.params.rateId);

      if (!rateCard) {
        return res.status(404).json({ message: 'Rate card not found' });
      }

      res.json(rateCard);
    } catch (error) {
      logger.error('Get rate error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getAllRates(req, res) {
    try {
      const filters = {};

      if (req.query.orderType) {
        filters.orderType = req.query.orderType;
      }

      if (req.query.fromZoneId) {
        filters.fromZoneId = req.query.fromZoneId;
      }

      const rates = await RateCard.findAll(filters);

      res.json(rates);
    } catch (error) {
      logger.error('Get all rates error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new RateController();
