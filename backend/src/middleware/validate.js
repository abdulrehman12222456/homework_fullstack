const { validationResult } = require('express-validator');
const { ApiError } = require('../utils/helpers');

// Runs after express-validator chains and returns field errors as { field: message }
function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = {};
  result.array().forEach((err) => {
    if (!errors[err.path]) errors[err.path] = err.msg;
  });
  return next(new ApiError(422, 'Please check the highlighted fields.', errors));
}

module.exports = validate;
