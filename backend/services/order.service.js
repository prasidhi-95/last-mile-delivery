const pool = require('../config/database');
const { generateUUID } = require('../utils/helpers');
const { ORDER_STATUS } = require('../config/constants');
const logger = require('../utils/logger');

class OrderService {
  async createOrder(orderData, customerId, calculatedCharge, pickupZoneId, dropZoneId) {
    try {
      const orderId = generateUUID();
      const query = `
        INSERT INTO orders (
          id, customer_id, pickup_address, drop_address, pickup_zone_id, drop_zone_id,
          order_type, payment_type, actual_weight, volumetric_weight, billable_weight,
          base_charge, cod_surcharge, total_charge, status, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, NOW(), NOW())
        RETURNING *
      `;

      const values = [
        orderId,
        customerId,
        orderData.pickupAddress,
        orderData.dropAddress,
        pickupZoneId,
        dropZoneId,
        orderData.orderType,
        orderData.paymentType,
        calculatedCharge.actualWeight,
        calculatedCharge.volumetricWeight,
        calculatedCharge.billableWeight,
        calculatedCharge.baseCharge,
        calculatedCharge.codSurcharge,
        calculatedCharge.totalCharge,
        ORDER_STATUS.CREATED,
      ];

      const result = await pool.query(query, values);

      await this.logOrderHistory(orderId, null, ORDER_STATUS.CREATED, customerId, 'Order created');

      logger.info('Order created', { orderId });
      return result.rows[0];
    } catch (error) {
      logger.error('Error creating order', error);
      throw error;
    }
  }

  async getOrderById(orderId) {
    try {
      const query = `
        SELECT o.*, c.name as customer_name, c.email as customer_email,
               a.name as agent_name, a.email as agent_email
        FROM orders o
        LEFT JOIN users c ON o.customer_id = c.id
        LEFT JOIN users a ON o.agent_id = a.id
        WHERE o.id = $1
      `;

      const result = await pool.query(query, [orderId]);
      return result.rows[0] || null;
    } catch (error) {
      logger.error('Error fetching order', error);
      throw error;
    }
  }

  async getOrders(filters = {}) {
    try {
      let query = `
        SELECT o.*, c.name as customer_name, a.name as agent_name
        FROM orders o
        LEFT JOIN users c ON o.customer_id = c.id
        LEFT JOIN users a ON o.agent_id = a.id
        WHERE 1=1
      `;

      const params = [];
      let paramIndex = 1;

      if (filters.status) {
        query += ` AND o.status = $${paramIndex}`;
        params.push(filters.status);
        paramIndex++;
      }

      if (filters.customerId) {
        query += ` AND o.customer_id = $${paramIndex}`;
        params.push(filters.customerId);
        paramIndex++;
      }

      query += ` ORDER BY o.created_at DESC LIMIT 50`;

      const result = await pool.query(query, params);
      return result.rows;
    } catch (error) {
      logger.error('Error fetching orders', error);
      throw error;
    }
  }

  async updateOrderStatus(orderId, newStatus, changedBy, reason = '') {
    try {
      const currentOrder = await this.getOrderById(orderId);

      if (!currentOrder) {
        throw new Error('Order not found');
      }

      const oldStatus = currentOrder.status;

      const query = `
        UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *
      `;

      const result = await pool.query(query, [newStatus, orderId]);

      await this.logOrderHistory(orderId, oldStatus, newStatus, changedBy, reason);

      logger.info('Order status updated', { orderId, oldStatus, newStatus });
      return result.rows[0];
    } catch (error) {
      logger.error('Error updating order status', error);
      throw error;
    }
  }

  async logOrderHistory(orderId, oldStatus, newStatus, changedBy, reason = '') {
    try {
      const historyId = generateUUID();
      const query = `
        INSERT INTO order_history (id, order_id, old_status, new_status, changed_by, reason, changed_at)
        VALUES ($1, $2, $3, $4, $5, $6, NOW())
      `;

      await pool.query(query, [historyId, orderId, oldStatus, newStatus, changedBy, reason]);

      logger.info('Order history logged', { orderId, newStatus });
    } catch (error) {
      logger.error('Error logging order history', error);
      throw error;
    }
  }

  async getOrderTimeline(orderId) {
    try {
      const query = `
        SELECT oh.old_status, oh.new_status, oh.changed_at, u.name as changed_by_name, oh.reason
        FROM order_history oh
        LEFT JOIN users u ON oh.changed_by = u.id
        WHERE oh.order_id = $1
        ORDER BY oh.changed_at ASC
      `;

      const result = await pool.query(query, [orderId]);
      return result.rows;
    } catch (error) {
      logger.error('Error fetching order timeline', error);
      throw error;
    }
  }
}

module.exports = new OrderService();
