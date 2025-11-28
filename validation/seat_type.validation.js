const Joi = require("joi");

const validateSeat_type = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = validateSeat_type;
