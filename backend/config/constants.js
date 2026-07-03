// Order Status Lifecycle
const ORDER_STATUS = {
  CREATED: 'Created',
  PICKED_UP: 'Picked Up',
  IN_TRANSIT: 'In Transit',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
  FAILED: 'Failed',
  RESCHEDULED: 'Rescheduled',
};

// User Roles
const USER_ROLES = {
  CUSTOMER: 'customer',
  AGENT: 'agent',
  ADMIN: 'admin',
};

// Agent Status
const AGENT_STATUS = {
  AVAILABLE: 'Available',
  ASSIGNED: 'Assigned',
  ON_BREAK: 'On Break',
  OFFLINE: 'Offline',
};

// Order Types
const ORDER_TYPE = {
  B2B: 'B2B',
  B2C: 'B2C',
};

// Payment Types
const PAYMENT_TYPE = {
  PREPAID: 'Prepaid',
  COD: 'COD',
};

// Volumetric Weight Divisor
const VOLUMETRIC_WEIGHT_DIVISOR = 5000;

// Agent Configuration
const AGENT_CONFIG = {
  MAX_LOAD_CAPACITY: 5,
  MAX_FAILED_DELIVERIES_24H: 3,
  AVAILABLE_RADIUS_KM: 50,
};

module.exports = {
  ORDER_STATUS,
  USER_ROLES,
  AGENT_STATUS,
  ORDER_TYPE,
  PAYMENT_TYPE,
  VOLUMETRIC_WEIGHT_DIVISOR,
  AGENT_CONFIG,
};
