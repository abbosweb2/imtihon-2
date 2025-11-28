const Joi = require("joi");

const validateSeat = (data) => {
  const schema = Joi.object({
    sector: Joi.string().required(),
    row_number: Joi.string().required(),
    number: Joi.string().required(),
    venue_id: Joi.number().integer().required(),
    seat_type_id: Joi.number().integer().required(),
    location_in_schema: Joi.boolean().optional(),
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = validateSeat;
