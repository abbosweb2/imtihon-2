const Joi = require("joi");

const validateVenuePhoto = (data) => {
  const schema = Joi.object({
    venue_id: Joi.number().integer().required().messages({
      "any.required": "venue_id maydoni majburiy",
      "number.base": "venue_id raqam bo‘lishi kerak",
    }),
    url: Joi.string().uri().required().messages({
      "any.required": "url maydoni majburiy",
      "string.uri": "url haqiqiy URL bo‘lishi kerak",
    }),
  });

  return schema.validate(data);
};

module.exports = { validateVenuePhoto };
