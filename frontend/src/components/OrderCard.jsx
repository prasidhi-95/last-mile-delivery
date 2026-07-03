import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/order-card.css';

function OrderCard({ order }) {
  const getStatusColor = (status) => {
    const colors = {
      'Created': '#FFA500',
      'Picked Up': '#4169E1',
      'In Transit': '#1E90FF',
      'Out for Delivery': '#32CD32',
      'Delivered': '#00AA00',
      'Failed': '#FF0000',
      'Rescheduled': '#FFB6C1',
    };
    return colors[status] || '#000';
  };

  return (
    <Link to={`/orders/${order.id}`} className="order-card">
      <div className="order-header">
        <h3>Order {order.id.substring(0, 8)}</h3>
        <span className="status" style={{ backgroundColor: getStatusColor(order.status) }}>
          {order.status}
        </span>
      </div>

      <div className="order-details">
        <p>
          <strong>From:</strong> {order.pickup_address}
        </p>
        <p>
          <strong>To:</strong> {order.drop_address}
        </p>
        <p>
          <strong>Charge:</strong> ₹{order.total_charge}
        </p>
        <p>
          <strong>Type:</strong> {order.order_type}
        </p>
      </div>

      {order.agent_name && (
        <div className="agent-info">
          <p>
            <strong>Agent:</strong> {order.agent_name}
          </p>
        </div>
      )}

      <div className="order-timestamp">
        <small>Created: {new Date(order.created_at).toLocaleDateString()}</small>
      </div>
    </Link>
  );
}

export default OrderCard;
