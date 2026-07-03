const errorMiddleware = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.status) {
    return res.status(err.status).json({ message: err.message });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message, details: err.details });
  }

  res.status(500).json({ message: 'Internal server error' });
};

module.exports = errorMiddleware;
