const Joi = require("joi");

const validateTicked_status = (data) => {
  const schema = Joi.object({
    name: Joi.string()
      .min(2)
      .max(50)
      .required()
      .messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 2 characters",
        "string.max": "Name must be at most 50 characters",
      }),
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = validateTicked_status;