const Joi = require("joi");

exports.validateBooking = (data) => {
  const schema = Joi.object({
    cart_id: Joi.number().integer().required(),
    ticket_id: Joi.number().integer().required(),
    payment_method_id: Joi.number().integer().required(),
    delivery_method_id: Joi.number().integer().required(),
    discount_coupon: Joi.string().optional(),
    status: Joi.string().required(),
    finished: Joi.date().optional()
  });

  return schema.validate(data);
};
