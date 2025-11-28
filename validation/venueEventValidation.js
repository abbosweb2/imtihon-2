const Joi = require("joi");

exports.validateVenueEvent = (data) => {
  const schema = Joi.object({
    type_id: Joi.number().required(),
  });
  return schema.validate(data);
};
