const { ticed_status } = require("../model"); 
const ticked_status = require("../model/ticked_status");
const validateTicked_status = require("../validation/ticked_status.validation"); 

// GET all delivery methods
exports.getTicked_status = async (req, res) => {
  try {
    const methods = await ticed_status.findAll();
    res.status(200).json(methods);
  } catch (err) {
    console.error("❌ Ticked_status Get Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get by ID
exports.getTicked_statusById = async (req, res) => {
  try {
    const method = await ticked_status.findByPk(req.params.id);
    if (!method) return res.status(404).json({ error: "not found" });
    res.status(200).json(method);
  } catch (err) {
    console.error("GetById Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// CREATE method
exports.createTicked_status = async (req, res) => {
  // Joi validation
  const { error } = validateTicked_status(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const method = await ticed_status.create({ name: req.body.name });
    res.status(201).json(method);
  } catch (err) {
    console.error("Create Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateTicked_status = async (req, res) => {
  const { error } = validateTicked_status(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const method = await ticed_status.findByPk(req.params.id);
    if (!method) return res.status(404).json({ error: "not found" });

    await method.update({ name: req.body.name });
    res.status(200).json(method);
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteTicked_status = async (req, res) => {
  try {
    const method = await ticked_status.findByPk(req.params.id);
    if (!method) return res.status(404).json({ error: "not found" });

    const result = method.toJSON();
    await method.destroy();
    res.status(200).json(result);
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ error: err.message });
  }
};