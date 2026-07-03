import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import OrderForm from '../components/OrderForm';
import OrderCard from '../components/OrderCard';
import api from '../services/api';
import '../styles/dashboard.css';

function DashboardPage() {
  const { isAuthenticated, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      fetchOrders();
    }
  }, [isAuthenticated, navigate]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (err) {
      setError('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrder = async (formData) => {
    try {
      setLoading(true);
      const response = await api.post('/orders', formData);
      alert('Order created successfully!');
      fetchOrders();
      setActiveTab('orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="container">
        <h1>Welcome, {user?.name}!</h1>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            My Orders
          </button>
          {user?.role === 'customer' && (
            <button
              className={`tab ${activeTab === 'create' ? 'active' : ''}`}
              onClick={() => setActiveTab('create')}
            >
              Create Order
            </button>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        {activeTab === 'orders' && (
          <div className="orders-section">
            <h2>Your Orders</h2>
            {loading && <p>Loading orders...</p>}
            {orders.length === 0 && !loading && <p>No orders found</p>}
            <div className="orders-grid">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'create' && user?.role === 'customer' && (
          <div className="create-order-section">
            <OrderForm onSubmit={handleCreateOrder} loading={loading} />
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
