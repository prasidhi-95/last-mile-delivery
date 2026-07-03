const express = require('express');
const ordersController = require('../controllers/orders.controller');
const { authMiddleware, requireCustomer, requireAgent } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', authMiddleware, requireCustomer, ordersController.createOrder);
router.get('/', authMiddleware, ordersController.getOrders);
router.get('/:orderId', authMiddleware, ordersController.getOrder);
router.patch('/:orderId/status', authMiddleware, ordersController.updateOrderStatus);

module.exports = router;
