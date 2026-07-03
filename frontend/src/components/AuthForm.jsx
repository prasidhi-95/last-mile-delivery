import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../styles/auth-form.css';

function AuthForm({ type = 'login', onSuccess }) {
  const { login, register } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer',
    zoneId: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (type === 'login') {
        await login(formData.email, formData.password);
      } else {
        // Filter out empty zoneId for non-agent roles
        const dataToSend = { ...formData };
        if (dataToSend.role !== 'agent') {
          delete dataToSend.zoneId;
        } else if (!dataToSend.zoneId) {
          delete dataToSend.zoneId;
        }
        await register(dataToSend);
      }
      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>{type === 'login' ? 'Login' : 'Register'}</h2>

      {error && <div className="error-message">{error}</div>}

      {type === 'register' && (
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      )}

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      {type === 'register' && (
        <>
          <input
            type="tel"
            name="phone"
            placeholder="Phone (optional)"
            value={formData.phone}
            onChange={handleChange}
          />

          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="customer">Customer</option>
            <option value="agent">Delivery Agent</option>
            <option value="admin">Admin</option>
          </select>

          {formData.role === 'agent' && (
            <input
              type="text"
              name="zoneId"
              placeholder="Zone ID (optional)"
              value={formData.zoneId}
              onChange={handleChange}
            />
          )}
        </>
      )}

      <button type="submit" disabled={loading}>
        {loading ? 'Processing...' : type === 'login' ? 'Login' : 'Register'}
      </button>
    </form>
  );
}

export default AuthForm;
