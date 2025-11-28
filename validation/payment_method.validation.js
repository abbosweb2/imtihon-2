const Joi = require("joi");

exports.validatePaymentMethod = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
  });

  return schema.validate(data);
};
