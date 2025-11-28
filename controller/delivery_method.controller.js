const { DeliveryMethod } = require("../model"); // model faylini to'g'ri import qiling
const validateDeliveryMethod = require("../validation/validateDeliveryMethod"); // ❌ single function import

// GET all delivery methods
exports.getDeliveryMethods = async (req, res) => {
  try {
    const methods = await DeliveryMethod.findAll();
    res.status(200).json(methods);
  } catch (err) {
    console.error("❌ DeliveryMethod Get Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET delivery method by ID
exports.getDeliveryMethodById = async (req, res) => {
  try {
    const method = await DeliveryMethod.findByPk(req.params.id);
    if (!method) return res.status(404).json({ error: "Delivery method not found" });
    res.status(200).json(method);
  } catch (err) {
    console.error("❌ DeliveryMethod GetById Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// CREATE delivery method
exports.createDeliveryMethod = async (req, res) => {
  // Joi validation
  const { error } = validateDeliveryMethod(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const method = await DeliveryMethod.create({ name: req.body.name });
    res.status(201).json(method);
  } catch (err) {
    console.error("❌ DeliveryMethod Create Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// UPDATE delivery method
exports.updateDeliveryMethod = async (req, res) => {
  // Joi validation
  const { error } = validateDeliveryMethod(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const method = await DeliveryMethod.findByPk(req.params.id);
    if (!method) return res.status(404).json({ error: "Delivery method not found" });

    await method.update({ name: req.body.name });
    res.status(200).json(method);
  } catch (err) {
    console.error("❌ DeliveryMethod Update Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// DELETE delivery method
exports.deleteDeliveryMethod = async (req, res) => {
  try {
    const method = await DeliveryMethod.findByPk(req.params.id);
    if (!method) return res.status(404).json({ error: "Delivery method not found" });

    const result = method.toJSON();
    await method.destroy();
    res.status(200).json(result);
  } catch (err) {
    console.error("❌ DeliveryMethod Delete Error:", err);
    res.status(500).json({ error: err.message });
  }
};
