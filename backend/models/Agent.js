const pool = require('../config/database');
const { generateUUID } = require('../utils/helpers');
const { AGENT_STATUS } = require('../config/constants');

class Agent {
  static async create(agentData) {
    const agentId = generateUUID();

    const query = `
      INSERT INTO agents (id, user_id, zone_id, status, current_load, last_latitude, last_longitude, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
      RETURNING *
    `;

    const result = await pool.query(query, [
      agentId,
      agentData.userId,
      agentData.zoneId,
      AGENT_STATUS.AVAILABLE,
      0,
      agentData.latitude || null,
      agentData.longitude || null,
    ]);

    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM agents WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const query = 'SELECT * FROM agents WHERE user_id = $1';
    const result = await pool.query(query, [userId]);
    return result.rows[0];
  }

  static async updateStatus(userId, status) {
    const query = `
      UPDATE agents
      SET status = $1, updated_at = NOW()
      WHERE user_id = $2
      RETURNING *
    `;

    const result = await pool.query(query, [status, userId]);
    return result.rows[0];
  }

  static async updateLocation(userId, latitude, longitude) {
    const query = `
      UPDATE agents
      SET last_latitude = $1, last_longitude = $2, last_updated = NOW()
      WHERE user_id = $3
      RETURNING *
    `;

    const result = await pool.query(query, [latitude, longitude, userId]);
    return result.rows[0];
  }

  static async findByZone(zoneId) {
    const query = `
      SELECT a.*, u.name, u.email
      FROM agents a
      JOIN users u ON a.user_id = u.id
      WHERE a.zone_id = $1
      ORDER BY a.created_at
    `;

    const result = await pool.query(query, [zoneId]);
    return result.rows;
  }
}

module.exports = Agent;
