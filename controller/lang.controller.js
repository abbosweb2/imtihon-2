const { Lang } = require("../model");
const validateLang = require("../validation/lang.validation");

// GET all
exports.getLangs = async (req, res) => {
  try {
    const list = await Lang.findAll();
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
exports.createLang = async (req, res) => {
  const { error } = validateLang(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const created = await Lang.create({ name: req.body.name });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE by name
exports.updateLang = async (req, res) => {
  const { error } = validateLang(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const existed = await Lang.findOne({ where: { name: req.params.name } });
    if (!existed) return res.status(404).json({ error: "Not found" });

    await existed.update({ name: req.body.name });
    res.status(200).json(existed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE by name
exports.deleteLang = async (req, res) => {
  try {
    const existed = await Lang.findOne({ where: { name: req.params.name } });
    if (!existed) return res.status(404).json({ error: "Not found" });

    const oldData = existed.toJSON();
    existed.destroy();

    res.status(200).json(oldData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
