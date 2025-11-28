// controller/payment_method.controller.js
const { PaymentMethod } = require("../model");

// GET all payment methods
exports.getPaymentMethods = async (req, res) => {
  try {
    const methods = await PaymentMethod.findAll();
    res.status(200).json(methods);
  } catch (err) {
    console.error("❌ PaymentMethod Get Error:", err);
    res.status(500).send(err.message);
  }
};

// GET payment method by ID
exports.getPaymentMethodById = async (req, res) => {
  try {
    const method = await PaymentMethod.findByPk(req.params.id);
    if (!method) return res.status(404).send("Payment method not found");
    res.status(200).json(method);
  } catch (err) {
    console.error("❌ PaymentMethod GetById Error:", err);
    res.status(500).send(err.message);
  }
};

// CREATE payment method
exports.createPaymentMethod = async (req, res) => {
  try {
    const { name } = req.body;
    const method = await PaymentMethod.create({ name });
    res.status(201).json(method);
  } catch (err) {
    console.error("❌ PaymentMethod Create Error:", err);
    res.status(500).send(err.message);
  }
};

// UPDATE payment method
exports.updatePaymentMethod = async (req, res) => {
  try {
    const method = await PaymentMethod.findByPk(req.params.id);
    if (!method) return res.status(404).send("Payment method not found");

    const { name } = req.body;
    await method.update({ name });

    res.status(200).json(method);
  } catch (err) {
    console.error("❌ PaymentMethod Update Error:", err);
    res.status(500).send(err.message);
  }
};

// DELETE payment method
exports.deletePaymentMethod = async (req, res) => {
  try {
    const method = await PaymentMethod.findByPk(req.params.id);
    if (!method) return res.status(404).send("Payment method not found");

    const result = method.toJSON();
    await method.destroy();

    res.status(200).json(result);
  } catch (err) {
    console.error("❌ PaymentMethod Delete Error:", err);
    res.status(500).send(err.message);
  }
};
