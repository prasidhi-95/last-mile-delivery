const pool = require('../config/database');
const { calculateDistance } = require('../utils/helpers');
const { AGENT_CONFIG, AGENT_STATUS } = require('../config/constants');
const logger = require('../utils/logger');

class AutoAssignmentService {
  async autoAssignAgent(orderId, dropLocation, dropZoneId) {
    try {
      const availableAgents = await this.getAvailableAgentsInZone(dropZoneId);

      if (availableAgents.length === 0) {
        throw new Error('No available agents found in the zone');
      }

      logger.info('Available agents found', { count: availableAgents.length });

      const agentsWithDistance = availableAgents.map((agent) => ({
        ...agent,
        distance: calculateDistance(
          agent.last_latitude,
          agent.last_longitude,
          dropLocation.latitude,
          dropLocation.longitude
        ),
      }));

      const withinRadius = agentsWithDistance.filter(
        (agent) => agent.distance <= AGENT_CONFIG.AVAILABLE_RADIUS_KM
      );

      if (withinRadius.length === 0) {
        throw new Error(`No agents within ${AGENT_CONFIG.AVAILABLE_RADIUS_KM}km`);
      }

      const sorted = withinRadius.sort((a, b) => a.distance - b.distance);
      const selectedAgent = sorted[0];

      logger.info('Agent selected for assignment', { agentId: selectedAgent.id, distance: selectedAgent.distance });

      await this.assignAgentToOrder(selectedAgent.id, orderId);

      return {
        agentId: selectedAgent.id,
        agentName: selectedAgent.name,
        distance: parseFloat(selectedAgent.distance.toFixed(2)),
      };
    } catch (error) {
      logger.error('Auto-assignment error', error);
      throw error;
    }
  }

  async getAvailableAgentsInZone(zoneId) {
    try {
      const query = `
        SELECT u.id, u.name, u.email, a.status, a.current_load, 
               a.last_latitude, a.last_longitude, a.last_updated
        FROM users u
        JOIN agents a ON u.id = a.user_id
        WHERE u.role = 'agent' AND a.zone_id = $1 AND a.status = $2 AND a.current_load < $3
        ORDER BY a.last_updated DESC
      `;

      const result = await pool.query(query, [
        zoneId,
        AGENT_STATUS.AVAILABLE,
        AGENT_CONFIG.MAX_LOAD_CAPACITY,
      ]);

      return result.rows;
    } catch (error) {
      logger.error('Error fetching available agents', error);
      throw error;
    }
  }

  async assignAgentToOrder(agentId, orderId) {
    try {
      const query = `
        UPDATE orders SET agent_id = $1, updated_at = NOW() WHERE id = $2 RETURNING *
      `;

      const result = await pool.query(query, [agentId, orderId]);

      if (result.rows.length === 0) {
        throw new Error('Order not found');
      }

      await this.incrementAgentLoad(agentId, 1);
      return result.rows[0];
    } catch (error) {
      logger.error('Error assigning agent to order', error);
      throw error;
    }
  }

  async incrementAgentLoad(agentId, increment) {
    try {
      const query = `
        UPDATE agents SET current_load = current_load + $1, updated_at = NOW()
        WHERE user_id = $2 RETURNING current_load
      `;

      const result = await pool.query(query, [increment, agentId]);
      return result.rows[0];
    } catch (error) {
      logger.error('Error updating agent load', error);
      throw error;
    }
  }

  async updateAgentLocation(agentId, latitude, longitude) {
    try {
      const query = `
        UPDATE agents SET last_latitude = $1, last_longitude = $2, last_updated = NOW()
        WHERE user_id = $3 RETURNING *
      `;

      const result = await pool.query(query, [latitude, longitude, agentId]);
      return result.rows[0];
    } catch (error) {
      logger.error('Error updating agent location', error);
      throw error;
    }
  }
}

module.exports = new AutoAssignmentService();
