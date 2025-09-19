const Joi = require('joi');

// Contact validation schema
const contactSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(1)
    .max(100)
    .required()
    .messages({
      'string.empty': 'Name is required',
      'string.min': 'Name cannot be empty',
      'string.max': 'Name must be less than 100 characters',
      'any.required': 'Name is required'
    }),
  
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      'string.email': 'Please enter a valid email address',
      'string.empty': 'Email is required',
      'any.required': 'Email is required'
    }),
  
  phone: Joi.string()
    .pattern(/^\d{10}$/)
    .required()
    .messages({
      'string.pattern.base': 'Phone number must be exactly 10 digits',
      'string.empty': 'Phone number is required',
      'any.required': 'Phone number is required'
    })
});

// Validation middleware
const validateContact = (req, res, next) => {
  const { error, value } = contactSchema.validate(req.body, { 
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const errorMessages = error.details.reduce((acc, detail) => {
      acc[detail.path[0]] = detail.message;
      return acc;
    }, {});

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errorMessages
    });
  }

  req.body = value; // Use sanitized data
  next();
};

// Pagination validation
const validatePagination = (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  // Ensure positive numbers and reasonable limits
  req.query.page = Math.max(1, page);
  req.query.limit = Math.min(Math.max(1, limit), 100); // Max 100 per page

  next();
};

module.exports = {
  validateContact,
  validatePagination
};
