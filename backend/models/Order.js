const pool = require('../config/database');
const { generateUUID } = require('../utils/helpers');

class Order {
  static async create(orderData) {
    const orderId = generateUUID();

    const query = `
      INSERT INTO orders (
        id, customer_id, agent_id, pickup_address, drop_address,
        pickup_zone_id, drop_zone_id, order_type, payment_type,
        actual_weight, volumetric_weight, billable_weight,
        base_charge, cod_surcharge, total_charge, status, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, NOW(), NOW())
      RETURNING *
    `;

    const result = await pool.query(query, [
      orderId,
      orderData.customerId,
      orderData.agentId || null,
      orderData.pickupAddress,
      orderData.dropAddress,
      orderData.pickupZoneId,
      orderData.dropZoneId,
      orderData.orderType,
      orderData.paymentType,
      orderData.actualWeight,
      orderData.volumetricWeight,
      orderData.billableWeight,
      orderData.baseCharge,
      orderData.codSurcharge,
      orderData.totalCharge,
      orderData.status || 'Created',
    ]);

    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM orders WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findAll(filters = {}) {
    let query = 'SELECT * FROM orders WHERE 1=1';
    const params = [];

    if (filters.customerId) {
      query += ` AND customer_id = $${params.length + 1}`;
      params.push(filters.customerId);
    }

    if (filters.status) {
      query += ` AND status = $${params.length + 1}`;
      params.push(filters.status);
    }

    query += ' ORDER BY created_at DESC LIMIT 50';

    const result = await pool.query(query, params);
    return result.rows;
  }

  static async updateStatus(orderId, status) {
    const query = `
      UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *
    `;

    const result = await pool.query(query, [status, orderId]);
    return result.rows[0];
  }
}

module.exports = Order;
