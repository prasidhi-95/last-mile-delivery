const express = require('express');
const agentsController = require('../controllers/agents.controller');
const { authMiddleware, requireAgent } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/profile', authMiddleware, requireAgent, agentsController.getAgentProfile);
router.patch('/status', authMiddleware, requireAgent, agentsController.updateAgentStatus);
router.patch('/location', authMiddleware, requireAgent, agentsController.updateAgentLocation);

module.exports = router;
