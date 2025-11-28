const Joi = require("joi");

const validateCustomerAddress = (data) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    name: Joi.string().required(),
    region_id: Joi.number().required(),
    district_id: Joi.number().required(),
    street: Joi.string().required(),
    house: Joi.string().required(),
    flat: Joi.string().optional(),
    location: Joi.string().optional(),
    post_index: Joi.string().optional(),
    info: Joi.string().optional(),
  });

  return schema.validate(data);
};

module.exports = validateCustomerAddress;
