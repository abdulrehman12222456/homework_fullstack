const { isProduction } = require('../config/env');

function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let { message } = err;
  let { errors } = err;

  // Duplicate email or phone
  if (err.code === 11000) {
    status = 409;
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    const label = field === 'phone' ? 'phone number' : field;
    message = `An account with this ${label} already exists.`;
    errors = { [field]: message };
  }

  // Invalid MongoDB id in the URL
  if (err.name === 'CastError') {
    status = 404;
    message = 'Not found.';
  }

  if (err.name === 'ValidationError') {
    status = 422;
    errors = {};
    Object.values(err.errors).forEach((e) => {
      errors[e.path] = e.message;
    });
    message = 'Please check the highlighted fields.';
  }

  if (status >= 500) {
    console.error(err);
    if (isProduction) message = 'Something went wrong. Please try again.';
  }

  res.status(status).json({ message, ...(errors ? { errors } : {}) });
}

module.exports = { notFound, errorHandler };
