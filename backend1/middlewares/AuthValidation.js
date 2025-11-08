const Joi = require("joi");

// Signup validation
const signupValidation = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(180).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(3).max(180).required(),
    photo: Joi.string().optional(), // optional if you have a default image
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: "Bad Request",
      error: error.details[0].message, // clearer message
    });
  }

  next();
};

// Login validation
const loginValidation = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(3).max(180).required(),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: "Bad Request",
      error: error.details[0].message,
    });
  }

  next();
};

module.exports = {
  signupValidation,
  loginValidation,
};
