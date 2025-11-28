const Joi = require("joi");

const validateEvent = (data, isUpdate = false) => {
  const schema = Joi.object({
    name: Joi.string().min(2).required(),
    photo: Joi.string().uri().required(),
    start_date: Joi.string().isoDate().allow(null, ""),
    start_time: Joi.string().required(),
    finish_date: Joi.string().isoDate().required(),
    finish_time: Joi.string().required(),
    info: Joi.string().min(10).required(),
    event_type_id: Joi.number().integer().positive().required(),
    huma_category_id: Joi.number().integer().positive().required(),
    venue_id: Joi.number().integer().positive().required(),
    lang_id: Joi.number().integer().positive().required(),

    release_date: Joi.string().isoDate().required(),
  });

  if (isUpdate) {
    Object.keys(schema.describe().keys).forEach((key) => {
      schema._ids._byKey.get(key).schema = schema._ids._byKey.get(key).schema.optional();
    });
  }

  return schema.validate(data, { abortEarly: false });
};

module.exports = validateEvent;