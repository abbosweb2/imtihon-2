const { Region } = require("../model");
const validateRegion = require("../validation/region.validation");

// GET all
exports.getRegions = async (req, res) => {
  try {
    const list = await Region.findAll();
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
exports.createRegion = async (req, res) => {
  const { error } = validateRegion(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const created = await Region.create({ name: req.body.name });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE (name orqali)
exports.updateRegion = async (req, res) => {
  const { error } = validateRegion(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const existed = await Region.findOne({ where: { name: req.params.name } });
    if (!existed) return res.status(404).json({ error: "Not found" });

    await existed.update({ name: req.body.name });
    res.status(200).json(existed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE (name orqali)
exports.deleteRegion = async (req, res) => {
  try {
    const existed = await Region.findOne({ where: { name: req.params.name } });
    if (!existed) return res.status(404).json({ error: "Not found" });

    const oldData = existed.toJSON();
    await existed.destroy();

    res.status(200).json(oldData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
