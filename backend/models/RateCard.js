const pool = require('../config/database');
const { generateUUID } = require('../utils/helpers');

class RateCard {
  static async create(rateCardData) {
    const rateCardId = generateUUID();

    const query = `
      INSERT INTO rate_cards (id, from_zone_id, to_zone_id, order_type, rate_per_kg, min_charge, max_charge, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
      RETURNING *
    `;

    const result = await pool.query(query, [
      rateCardId,
      rateCardData.fromZoneId,
      rateCardData.toZoneId,
      rateCardData.orderType,
      rateCardData.ratePerKg,
      rateCardData.minCharge || null,
      rateCardData.maxCharge || null,
    ]);

    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM rate_cards WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findAll(filters = {}) {
    let query = 'SELECT * FROM rate_cards WHERE 1=1';
    const params = [];

    if (filters.orderType) {
      query += ` AND order_type = $${params.length + 1}`;
      params.push(filters.orderType);
    }

    if (filters.fromZoneId) {
      query += ` AND from_zone_id = $${params.length + 1}`;
      params.push(filters.fromZoneId);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    return result.rows;
  }
}

module.exports = RateCard;
