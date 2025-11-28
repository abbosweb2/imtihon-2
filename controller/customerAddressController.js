const validateCustomerAddress = require("../validation/validateCustomerAddress");
const { CustomerAdress, Customer } = require("../model");

exports.getAllAddresses = async (req, res) => {
  try {
    const addresses = await CustomerAdress.findAll({
  include: [
    {
      model: Customer,
      as: "customer", // alias modelda belgilangan
      attributes: ["id", "first_name", "last_name", "email"], // mavjud ustunlar
    },
  ],
});

    res.status(200).json(addresses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getAddressById = async (req, res) => {
  try {
    const address = await CustomerAdress.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "customer",
          attributes: ["id", "first_name", "email"],
        },
      ],
    });
    if (!address) return res.status(404).json({ message: "Address not found" });
    res.status(200).json(address);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// CREATE address
exports.createAddress = async (req, res) => {
  const { error } = validateCustomerAddress(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const newAddress = await CustomerAdress.create(req.body);
    res.status(201).json(newAddress);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE address
exports.updateAddress = async (req, res) => {
  const { error } = validateCustomerAddress(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const updated = await CustomerAdress.update(req.body, {
      where: { id: req.params.id },
      returning: true,
    });
    if (updated[0] === 0) return res.status(404).json({ message: "Address not found" });
    res.status(200).json(updated[1][0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE address
exports.deleteAddress = async (req, res) => {
  try {
    const deleted = await CustomerAdress.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: "Address not found" });
    res.status(200).json({ message: "Address deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
