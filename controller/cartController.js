const { Cart, Customer } = require("../model");
const validateCart = require("../validation/cartValidation");

// GET ALL CARTS
exports.getAllCarts = async (req, res) => {
  try {
    const carts = await Cart.findAll({
      include: [
        { model: Customer, as: "customer", attributes: ["id", "first_name", "email","last_name","phone",] }
      ]
    });
    res.status(200).json(carts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET CART BY ID
exports.getCartById = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id, {
      include: [
        { model: Customer, as: "customer", attributes: ["id", "first_name", "email"] }
      ]
    });
    if (!cart) return res.status(404).json({ error: "Cart not found" });
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE CART
exports.createCart = async (req, res) => {
  const { error } = validateCart(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    // Customer mavjudligini tekshirish
    const customer = await Customer.findByPk(req.body.customer_id);
    if (!customer) return res.status(400).json({ error: "Customer not found" });

    const cart = await Cart.create(req.body);
    const fullCart = await Cart.findByPk(cart.id, {
      include: [{ model: Customer, as: "customer", attributes: ["id", "name", "email"] }]
    });

    res.status(201).json(fullCart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE CART
exports.updateCart = async (req, res) => {
  const { error } = validateCart(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    await cart.update(req.body);

    const fullCart = await Cart.findByPk(cart.id, {
      include: [{ model: Customer, as: "customer", attributes: ["id", "name", "email"] }]
    });

    res.status(200).json(fullCart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE CART
exports.deleteCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    await cart.destroy();
    res.status(200).json({ message: "Cart deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
