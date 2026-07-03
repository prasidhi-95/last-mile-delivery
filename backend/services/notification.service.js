const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'your_email@gmail.com',
    pass: process.env.SMTP_PASSWORD || 'your_app_password',
  },
});

class NotificationService {
  async sendOrderStatusEmail(customerEmail, customerName, orderId, newStatus, orderDetails = {}) {
    try {
      const statusMessages = {
        'Picked Up': 'Your package has been picked up!',
        'In Transit': 'Your package is on its way!',
        'Out for Delivery': 'Your package is out for delivery today!',
        'Delivered': 'Your package has been delivered!',
        'Failed': 'Delivery attempt failed. Please reschedule.',
        'Rescheduled': 'Your delivery has been rescheduled.',
      };

      const htmlContent = `
        <h2>Order Status Update</h2>
        <p>Dear ${customerName},</p>
        <p>${statusMessages[newStatus] || `Your order status has been updated to: ${newStatus}`}</p>
        
        <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Status:</strong> ${newStatus}</p>
          ${orderDetails.totalCharge ? `<p><strong>Charge:</strong> ₹${orderDetails.totalCharge}</p>` : ''}
        </div>

        <p>Thank you for using our service!</p>
      `;

      const mailOptions = {
        from: process.env.SMTP_FROM || 'noreply@lastmiledelivery.com',
        to: customerEmail,
        subject: `Order ${orderId} - Status: ${newStatus}`,
        html: htmlContent,
      };

      await transporter.sendMail(mailOptions);
      logger.info('Order status email sent', { customerEmail, orderId, newStatus });
    } catch (error) {
      logger.error('Error sending order status email', error);
    }
  }

  async sendOrderConfirmationEmail(customerEmail, customerName, orderId, orderData) {
    try {
      const htmlContent = `
        <h2>Order Confirmation</h2>
        <p>Dear ${customerName},</p>
        <p>Your order has been successfully created!</p>
        
        <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Total Charge:</strong> ₹${orderData.totalCharge}</p>
        </div>

        <p>Thank you for your order!</p>
      `;

      const mailOptions = {
        from: process.env.SMTP_FROM || 'noreply@lastmiledelivery.com',
        to: customerEmail,
        subject: `Order Confirmation - ${orderId}`,
        html: htmlContent,
      };

      await transporter.sendMail(mailOptions);
      logger.info('Order confirmation email sent', { customerEmail, orderId });
    } catch (error) {
      logger.error('Error sending order confirmation email', error);
    }
  }
}

module.exports = new NotificationService();
