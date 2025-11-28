const Joi = require("joi");

const validateCart = (data) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    createdAt: Joi.date().required(),       
    finishedAt: Joi.date().allow(null),  
    status_id: Joi.number().required(),  
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = validateCart;
