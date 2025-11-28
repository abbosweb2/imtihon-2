const { CartItem, Ticket } = require("../model");
const { validateCartItem } = require("../validation/cartItem.validation");

// CREATE
exports.createCartItem = async (req, res) => {
  const { error } = validateCartItem(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const cartItem = await CartItem.create(req.body);
    res.status(201).json(cartItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ ALL
exports.getAllCartItems = async (req, res) => {
  try {
    const cartItems = await CartItem.findAll({
      include: [
        {
          model: Ticket,
          as: "ticket",   
          attributes: ["id", "event_id", "seat_id", "price", "ticket_type"]
        }
      ]
    });
    res.status(200).json(cartItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ ONE
// READ ONE
exports.getCartItemById = async (req, res) => {
  try {
    const cartItem = await CartItem.findByPk(req.params.id, {
      attributes: ["id", "ticket_id"],
      include: [
        {
          model: Ticket,
          as: "ticket",   
          attributes: ["id", "event_id", "seat_id", "price", "ticket_type"] 
        }
      ]
    });

    if (!cartItem) 
      return res.status(404).json({ error: "CartItem topilmadi" });

    res.status(200).json(cartItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// UPDATE
exports.updateCartItem = async (req, res) => {
  const { error } = validateCartItem(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const cartItem = await CartItem.findByPk(req.params.id);
    if (!cartItem) return res.status(404).json({ error: "CartItem topilmadi" });

    await cartItem.update(req.body);
    res.status(200).json(cartItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteCartItem = async (req, res) => {
  try {
    const cartItem = await CartItem.findByPk(req.params.id);
    if (!cartItem) return res.status(404).json({ error: "CartItem topilmadi" });

    await cartItem.destroy();
    res.status(200).json({ message: "CartItem o‘chirildi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
