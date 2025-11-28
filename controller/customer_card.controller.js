const { CustomerCard, Customer } = require("../model");
const validateCustomerCard = require("../validation/customer_card.validation");

// GET all
exports.getCustomerCards = async (req, res) => {
  try {
    const cards = await CustomerCard.findAll({
      include: {
        model: Customer,
        as: "customer",
        attributes: ["id", "first_name", "last_name", "email"],
      },
    });
    res.status(200).json(cards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET by ID
exports.getCustomerCardById = async (req, res) => {
  try {
    const card = await CustomerCard.findByPk(req.params.id, {
      include: {
        model: Customer,
        as: "customer",
        attributes: ["id", "first_name", "last_name", "email"],
      },
    });
    if (!card) return res.status(404).json({ error: "Not found" });
    res.status(200).json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
exports.createCustomerCard = async (req, res) => {
  const { error } = validateCustomerCard(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const card = await CustomerCard.create(req.body);
    res.status(201).json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateCustomerCard = async (req, res) => {
  const { error } = validateCustomerCard(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const card = await CustomerCard.findByPk(req.params.id);
    if (!card) return res.status(404).json({ error: "Not found" });

    await card.update(req.body);
    res.status(200).json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteCustomerCard = async (req, res) => {
  try {
    const card = await CustomerCard.findByPk(req.params.id);
    if (!card) return res.status(404).json({ error: "Not found" });

    const oldData = card.toJSON();
    await card.destroy();
    res.status(200).json(oldData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
