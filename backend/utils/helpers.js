const { v4: uuidv4 } = require('uuid');

// Calculate distance between two coordinates using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Calculate volumetric weight
const calculateVolumetricWeight = (length, breadth, height) => {
  return (length * breadth * height) / 5000;
};

// Calculate billable weight
const calculateBillableWeight = (actualWeight, volumetricWeight) => {
  return Math.max(actualWeight, volumetricWeight);
};

// Generate UUID
const generateUUID = () => uuidv4();

// Current timestamp
const getCurrentTimestamp = () => new Date().toISOString();

module.exports = {
  calculateDistance,
  calculateVolumetricWeight,
  calculateBillableWeight,
  generateUUID,
  getCurrentTimestamp,
};
