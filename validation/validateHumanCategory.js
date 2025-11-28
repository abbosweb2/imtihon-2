const Joi = require("joi");

const validateHumanCategory = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    start_age: Joi.number().min(0).required(),
    finish_age: Joi.number().min(0).required(),
    gender: Joi.string().valid("male", "female").required(),
  });

  return schema.validate(data);
};

module.exports = { validateHumanCategory };
