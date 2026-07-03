const pool = require('../config/database');
const { VOLUMETRIC_WEIGHT_DIVISOR, ORDER_TYPE, PAYMENT_TYPE } = require('../config/constants');
const { calculateVolumetricWeight, calculateBillableWeight } = require('../utils/helpers');
const logger = require('../utils/logger');

class RateCalculationService {
  async calculateCharge(orderData, pickupZoneId, dropZoneId, orderType, paymentType) {
    try {
      const { length, breadth, height } = orderData.packageDimensions;
      const volumetricWeight = calculateVolumetricWeight(length, breadth, height);
      const billableWeight = calculateBillableWeight(orderData.actualWeight, volumetricWeight);

      logger.info('Weight calculation', { actualWeight: orderData.actualWeight, volumetricWeight, billableWeight });

      const rateCard = await this.getRateCard(pickupZoneId, dropZoneId, orderType);

      if (!rateCard) {
        throw new Error(`No rate card found for zones ${pickupZoneId} -> ${dropZoneId}`);
      }

      let baseCharge = billableWeight * rateCard.rate_per_kg;

      if (rateCard.min_charge && baseCharge < rateCard.min_charge) {
        baseCharge = rateCard.min_charge;
      }
      if (rateCard.max_charge && baseCharge > rateCard.max_charge) {
        baseCharge = rateCard.max_charge;
      }

      let codSurcharge = 0;
      if (paymentType === PAYMENT_TYPE.COD) {
        codSurcharge = await this.getCODSurcharge(orderType);
      }

      const totalCharge = baseCharge + codSurcharge;

      return {
        actualWeight: orderData.actualWeight,
        volumetricWeight: parseFloat(volumetricWeight.toFixed(2)),
        billableWeight: parseFloat(billableWeight.toFixed(2)),
        baseCharge: parseFloat(baseCharge.toFixed(2)),
        codSurcharge: parseFloat(codSurcharge.toFixed(2)),
        totalCharge: parseFloat(totalCharge.toFixed(2)),
        rateCardId: rateCard.id,
      };
    } catch (error) {
      logger.error('Rate calculation error', error);
      throw error;
    }
  }

  async getRateCard(fromZoneId, toZoneId, orderType) {
    try {
      const query = `
        SELECT * FROM rate_cards
        WHERE from_zone_id = $1 AND to_zone_id = $2 AND order_type = $3
        LIMIT 1
      `;

      const result = await pool.query(query, [fromZoneId, toZoneId, orderType]);
      return result.rows[0] || null;
    } catch (error) {
      logger.error('Error fetching rate card', error);
      throw error;
    }
  }

  async getCODSurcharge(orderType) {
    try {
      const query = `
        SELECT surcharge_amount FROM cod_surcharges WHERE order_type = $1 LIMIT 1
      `;

      const result = await pool.query(query, [orderType]);
      return result.rows.length > 0 ? result.rows[0].surcharge_amount : 0;
    } catch (error) {
      logger.error('Error fetching COD surcharge', error);
      throw error;
    }
  }
}

module.exports = new RateCalculationService();
