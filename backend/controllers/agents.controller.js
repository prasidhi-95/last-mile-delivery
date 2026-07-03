const Agent = require('../models/Agent');
const AutoAssignmentService = require('../services/auto.assignment.service');
const logger = require('../utils/logger');

class AgentController {
  async getAgentProfile(req, res) {
    try {
      const agent = await Agent.findByUserId(req.user.id);

      if (!agent) {
        return res.status(404).json({ message: 'Agent profile not found' });
      }

      res.json(agent);
    } catch (error) {
      logger.error('Get agent profile error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateAgentStatus(req, res) {
    try {
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ message: 'Status required' });
      }

      const agent = await Agent.updateStatus(req.user.id, status);

      logger.info('Agent status updated', { agentId: req.user.id, status });

      res.json({
        message: 'Agent status updated',
        agent,
      });
    } catch (error) {
      logger.error('Update agent status error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateAgentLocation(req, res) {
    try {
      const { latitude, longitude } = req.body;

      if (latitude === undefined || longitude === undefined) {
        return res.status(400).json({ message: 'Latitude and longitude required' });
      }

      const updatedAgent = await AutoAssignmentService.updateAgentLocation(
        req.user.id,
        latitude,
        longitude
      );

      logger.info('Agent location updated', { agentId: req.user.id, latitude, longitude });

      res.json({
        message: 'Location updated',
        agent: updatedAgent,
      });
    } catch (error) {
      logger.error('Update agent location error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new AgentController();
