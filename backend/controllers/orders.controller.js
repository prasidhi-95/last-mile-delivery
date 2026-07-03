const Order = require('../models/Order');
const Zone = require('../models/Zone');
const OrderService = require('../services/order.service');
const RateCalculationService = require('../services/rate.calculation.service');
const AutoAssignmentService = require('../services/auto.assignment.service');
const NotificationService = require('../services/notification.service');
const { validateOrder } = require('../utils/validators');
const logger = require('../utils/logger');

class OrderController {
  async createOrder(req, res) {
    try {
      const { error, value } = validateOrder(req.body);

      if (error) {
        return res.status(400).json({ message: error.message });
      }

      const pickupZone = await Zone.detectZoneByCoordinates(
        req.body.pickupLocation.latitude,
        req.body.pickupLocation.longitude
      );

      const dropZone = await Zone.detectZoneByCoordinates(
        req.body.dropLocation.latitude,
        req.body.dropLocation.longitude
      );

      if (!pickupZone || !dropZone) {
        return res.status(400).json({ message: 'Invalid pickup or drop location' });
      }

      const charge = await RateCalculationService.calculateCharge(
        value,
        pickupZone.id,
        dropZone.id,
        value.orderType,
        value.paymentType
      );

      const order = await OrderService.createOrder(
        value,
        req.user.id,
        charge,
        pickupZone.id,
        dropZone.id
      );

      try {
        await AutoAssignmentService.autoAssignAgent(order.id, req.body.dropLocation, dropZone.id);
      } catch (assignmentError) {
        logger.warn('Auto-assignment failed', assignmentError);
      }

      const user = await User.findById(req.user.id);
      await NotificationService.sendOrderConfirmationEmail(user.email, user.name, order.id, charge);

      res.status(201).json({
        message: 'Order created successfully',
        order: {
          id: order.id,
          totalCharge: charge.totalCharge,
          status: order.status,
        },
      });
    } catch (error) {
      logger.error('Create order error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getOrder(req, res) {
    try {
      const order = await OrderService.getOrderById(req.params.orderId);

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      if (order.customer_id !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      const timeline = await OrderService.getOrderTimeline(order.id);

      res.json({
        ...order,
        timeline,
      });
    } catch (error) {
      logger.error('Get order error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getOrders(req, res) {
    try {
      const filters = {};

      if (req.user.role === 'customer') {
        filters.customerId = req.user.id;
      }

      if (req.query.status) {
        filters.status = req.query.status;
      }

      const orders = await OrderService.getOrders(filters);

      res.json(orders);
    } catch (error) {
      logger.error('Get orders error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateOrderStatus(req, res) {
    try {
      const { orderId } = req.params;
      const { newStatus, reason } = req.body;

      if (!newStatus) {
        return res.status(400).json({ message: 'newStatus required' });
      }

      const order = await OrderService.updateOrderStatus(
        orderId,
        newStatus,
        req.user.id,
        reason || ''
      );

      const user = await User.findById(order.customer_id);
      await NotificationService.sendOrderStatusEmail(
        user.email,
        user.name,
        orderId,
        newStatus,
        order
      );

      res.json({
        message: 'Order status updated',
        order,
      });
    } catch (error) {
      logger.error('Update order status error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new OrderController();
