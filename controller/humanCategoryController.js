const { HumanCategory } = require("../model");
const { validateHumanCategory } = require("../validation/validateHumanCategory");

exports.createHumanCategory = async (req, res) => {
  const { error } = validateHumanCategory(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const category = await HumanCategory.create(req.body);
    res.status(201).json(category);
  } catch (err) {
    console.error("Create Error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getHumanCategories = async (req, res) => {
  try {
    const categories = await HumanCategory.findAll();
    res.status(200).json(categories);
  } catch (err) {
    console.error("Get Error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getHumanCategoryById = async (req, res) => {
  try {
    const category = await HumanCategory.findByPk(req.params.id);

    if (!category)
      return res.status(404).json({ message: "Human category not found" });

    res.status(200).json(category);
  } catch (err) {
    console.error("GetById Error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateHumanCategory = async (req, res) => {
  const { error } = validateHumanCategory(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category)
      return res.status(404).json({ message: "Human category not found" });

    await category.update(req.body);

    res.status(200).json(category);
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteHumanCategory = async (req, res) => {
  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category)
      return res.status(404).json({ message: "Human category not found" });

    await category.destroy();

    res.status(200).json({ message: "Human category deleted" });
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ error: err.message });
  }
};
