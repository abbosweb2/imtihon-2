const { Customer, Lang } = require("../model");
const validateCustomer = require("../validation/customer.validation");

// GET all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll({
      include: {
        model: Lang,
        as: "lang",
        attributes: ["id", "name"],
      },
    });
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET by ID
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id, {
      include: {
        model: Lang,
        as: "lang",
        attributes: ["id", "name"],
      },
    });
    if (!customer) return res.status(404).json({ error: "Not found" });
    res.status(200).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE customer
exports.createCustomer = async (req, res) => {
  const { error } = validateCustomer(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE customer
exports.updateCustomer = async (req, res) => {
  const { error } = validateCustomer(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ error: "Not found" });

    await customer.update(req.body);
    res.status(200).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ error: "Not found" });

    const oldData = customer.toJSON();
    await customer.destroy();
    res.status(200).json(oldData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
