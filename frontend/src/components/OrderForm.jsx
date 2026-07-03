import React, { useState } from 'react';
import '../styles/order-form.css';

function OrderForm({ onSubmit, loading = false }) {
  const [formData, setFormData] = useState({
    pickupAddress: '',
    dropAddress: '',
    pickupLocation: { latitude: '', longitude: '' },
    dropLocation: { latitude: '', longitude: '' },
    packageDimensions: { length: '', breadth: '', height: '' },
    actualWeight: '',
    orderType: 'B2C',
    paymentType: 'Prepaid',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNestedChange = (e, section) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h2>Create Order</h2>

      {error && <div className="error-message">{error}</div>}

      <h3>Pickup Details</h3>
      <input
        type="text"
        name="pickupAddress"
        placeholder="Pickup Address"
        value={formData.pickupAddress}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="latitude"
        placeholder="Pickup Latitude"
        step="0.0001"
        value={formData.pickupLocation.latitude}
        onChange={(e) => handleNestedChange(e, 'pickupLocation')}
        required
      />
      <input
        type="number"
        name="longitude"
        placeholder="Pickup Longitude"
        step="0.0001"
        value={formData.pickupLocation.longitude}
        onChange={(e) => handleNestedChange(e, 'pickupLocation')}
        required
      />

      <h3>Drop Details</h3>
      <input
        type="text"
        name="dropAddress"
        placeholder="Drop Address"
        value={formData.dropAddress}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="latitude"
        placeholder="Drop Latitude"
        step="0.0001"
        value={formData.dropLocation.latitude}
        onChange={(e) => handleNestedChange(e, 'dropLocation')}
        required
      />
      <input
        type="number"
        name="longitude"
        placeholder="Drop Longitude"
        step="0.0001"
        value={formData.dropLocation.longitude}
        onChange={(e) => handleNestedChange(e, 'dropLocation')}
        required
      />

      <h3>Package Details</h3>
      <input
        type="number"
        name="length"
        placeholder="Length (cm)"
        value={formData.packageDimensions.length}
        onChange={(e) => handleNestedChange(e, 'packageDimensions')}
        required
      />
      <input
        type="number"
        name="breadth"
        placeholder="Breadth (cm)"
        value={formData.packageDimensions.breadth}
        onChange={(e) => handleNestedChange(e, 'packageDimensions')}
        required
      />
      <input
        type="number"
        name="height"
        placeholder="Height (cm)"
        value={formData.packageDimensions.height}
        onChange={(e) => handleNestedChange(e, 'packageDimensions')}
        required
      />
      <input
        type="number"
        name="actualWeight"
        placeholder="Actual Weight (kg)"
        step="0.1"
        value={formData.actualWeight}
        onChange={handleChange}
        required
      />

      <h3>Order Details</h3>
      <select name="orderType" value={formData.orderType} onChange={handleChange}>
        <option value="B2C">B2C</option>
        <option value="B2B">B2B</option>
      </select>

      <select name="paymentType" value={formData.paymentType} onChange={handleChange}>
        <option value="Prepaid">Prepaid</option>
        <option value="COD">Cash on Delivery</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? 'Creating Order...' : 'Create Order'}
      </button>
    </form>
  );
}

export default OrderForm;
