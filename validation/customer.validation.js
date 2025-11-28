const Joi = require("joi");

const validateCustomer = (data) => {
  const schema = Joi.object({
    first_name: Joi.string().min(2).max(50).required(),
    last_name: Joi.string().min(2).max(50).required(),
    phone: Joi.string().min(5).max(20).required(),
    hashed_password: Joi.string().min(6).required(),
    email: Joi.string().email().required(),
    birth_date: Joi.date().optional(),
    gender: Joi.number().integer().min(0).max(2).optional(),
    lang_id: Joi.number().integer().required(),
    hashed_refresh_token: Joi.string().optional(),
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = validateCustomer;
