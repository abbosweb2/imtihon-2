const Joi = require("joi");

exports.validateVenue = (data) => {
  const schema = Joi.object({
    address: Joi.string().required(),
    location: Joi.string().required(),
    site: Joi.string().required(),
    phone: Joi.string().required(),
    schema: Joi.string().required(),
    region_id: Joi.number().allow(null),
    district_id: Joi.number().allow(null),
  });

  return schema.validate(data);
};
