const Joi = require('joi');

const validateOrder = (order) => {
  const schema = Joi.object({
    pickupAddress: Joi.string().required(),
    dropAddress: Joi.string().required(),
    packageDimensions: Joi.object({
      length: Joi.number().positive().required(),
      breadth: Joi.number().positive().required(),
      height: Joi.number().positive().required(),
    }).required(),
    actualWeight: Joi.number().positive().required(),
    orderType: Joi.string().valid('B2B', 'B2C').required(),
    paymentType: Joi.string().valid('Prepaid', 'COD').required(),
  });

  return schema.validate(order);
};

const validateZone = (zone) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().optional(),
    boundaries: Joi.object({
      minLat: Joi.number().required(),
      maxLat: Joi.number().required(),
      minLong: Joi.number().required(),
      maxLong: Joi.number().required(),
    }).required(),
  });

  return schema.validate(zone);
};

const validateRateCard = (rateCard) => {
  const schema = Joi.object({
    fromZoneId: Joi.string().required(),
    toZoneId: Joi.string().required(),
    orderType: Joi.string().valid('B2B', 'B2C').required(),
    ratePerKg: Joi.number().positive().required(),
    minCharge: Joi.number().positive().optional(),
    maxCharge: Joi.number().positive().optional(),
  });

  return schema.validate(rateCard);
};

const validateUser = (user) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    phone: Joi.string().optional(),
    role: Joi.string().valid('customer', 'agent', 'admin').required(),
    zoneId: Joi.string().optional(),
  }).unknown(true);

  return schema.validate(user);
};

module.exports = {
  validateOrder,
  validateZone,
  validateRateCard,
  validateUser,
};
