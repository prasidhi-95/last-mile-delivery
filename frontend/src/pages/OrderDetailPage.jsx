import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/order-detail.css';

function OrderDetailPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/orders/${orderId}`);
      setOrder(response.data);
      setTimeline(response.data.timeline || []);
    } catch (err) {
      setError('Failed to fetch order details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container error-message">{error}</div>;
  if (!order) return <div className="container"><p>Order not found</p></div>;

  return (
    <div className="order-detail-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>

        <div className="order-detail">
          <h1>Order {order.id.substring(0, 8)}</h1>

          <div className="detail-card">
            <h2>Order Information</h2>
            <div className="detail-row">
              <span>Status:</span>
              <strong>{order.status}</strong>
            </div>
            <div className="detail-row">
              <span>Order Type:</span>
              <strong>{order.order_type}</strong>
            </div>
            <div className="detail-row">
              <span>Payment Type:</span>
              <strong>{order.payment_type}</strong>
            </div>
          </div>

          <div className="detail-card">
            <h2>Addresses</h2>
            <div className="detail-row">
              <span>Pickup:</span>
              <strong>{order.pickup_address}</strong>
            </div>
            <div className="detail-row">
              <span>Drop:</span>
              <strong>{order.drop_address}</strong>
            </div>
          </div>

          <div className="detail-card">
            <h2>Package Details</h2>
            <div className="detail-row">
              <span>Actual Weight:</span>
              <strong>{order.actual_weight} kg</strong>
            </div>
            <div className="detail-row">
              <span>Billable Weight:</span>
              <strong>{order.billable_weight} kg</strong>
            </div>
            <div className="detail-row">
              <span>Total Charge:</span>
              <strong>₹{order.total_charge}</strong>
            </div>
          </div>

          {order.agent_name && (
            <div className="detail-card">
              <h2>Assigned Agent</h2>
              <div className="detail-row">
                <span>Name:</span>
                <strong>{order.agent_name}</strong>
              </div>
              {order.agent_email && (
                <div className="detail-row">
                  <span>Email:</span>
                  <strong>{order.agent_email}</strong>
                </div>
              )}
            </div>
          )}

          {timeline.length > 0 && (
            <div className="detail-card">
              <h2>Status Timeline</h2>
              <div className="timeline">
                {timeline.map((entry, idx) => (
                  <div key={idx} className="timeline-entry">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <strong>
                        {entry.old_status || 'Created'} → {entry.new_status}
                      </strong>
                      <small>{new Date(entry.changed_at).toLocaleString()}</small>
                      {entry.reason && <p>{entry.reason}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderDetailPage;
