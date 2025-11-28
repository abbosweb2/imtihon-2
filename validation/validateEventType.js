const Joi = require("joi");

const validateEventType = (data) => {
  const schema = Joi.object({
    name: Joi.string().required().messages({
      "any.required": "name maydoni majburiy",
      "string.empty": "name bo‘sh bo‘lishi mumkin emas",
    }),
    parent_event_type_id: Joi.string().allow(null).messages({
      "string.base": "parent_event_type_id string bo‘lishi kerak",
    }),
  });

  return schema.validate(data);
};

module.exports = { validateEventType };
