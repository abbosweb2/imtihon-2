const { Booking, Ticket, PaymentMethod, DeliveryMethod, Cart } = require("../model");
const { validateBooking } = require("../validation/bookingValidation");

// CREATE BOOKING
exports.createBooking = async (req, res) => {
  const { error } = validateBooking(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    // Server tomonidan created_at avtomatik
    const booking = await Booking.create({
      cart_id: req.body.cart_id,
      ticket_id: req.body.ticket_id,
      payment_method_id: req.body.payment_method_id,
      delivery_method_id: req.body.delivery_method_id,
      discount_coupon: req.body.discount_coupon || null,
      status: req.body.status,
      finished: req.body.finished || null,
      created_at: new Date()
    });

    const result = await Booking.findByPk(booking.id, {
      include: [
        { model: Ticket, as: "ticket" },
        { model: PaymentMethod, as: "paymentMethod" },
        { model: DeliveryMethod, as: "deliveryMethod" },
        { model: Cart, as: "cart" }
      ]
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL BOOKINGS
exports.getBookings = async (req, res) => {
  try {
    const data = await Booking.findAll({
      include: [
        { model: Ticket, as: "ticket" },
        { model: PaymentMethod, as: "paymentMethod" },
        { model: DeliveryMethod, as: "deliveryMethod" },
        { model: Cart, as: "cart" }
      ]
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET BOOKING BY ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        { model: Ticket, as: "ticket" },
        { model: PaymentMethod, as: "paymentMethod" },
        { model: DeliveryMethod, as: "deliveryMethod" },
        { model: Cart, as: "cart" }
      ]
    });

    if (!booking) return res.status(404).json({ error: "Booking not found" });

    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE BOOKING
exports.updateBooking = async (req, res) => {
  const { error } = validateBooking(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ error: "Booking not found" });

    await booking.update({
      cart_id: req.body.cart_id,
      ticket_id: req.body.ticket_id,
      payment_method_id: req.body.payment_method_id,
      delivery_method_id: req.body.delivery_method_id,
      discount_coupon: req.body.discount_coupon || booking.discount_coupon,
      status: req.body.status,
      finished: req.body.finished || booking.finished
      // created_at o‘zgarmaydi
    });

    const result = await Booking.findByPk(booking.id, {
      include: [
        { model: Ticket, as: "ticket" },
        { model: PaymentMethod, as: "paymentMethod" },
        { model: DeliveryMethod, as: "deliveryMethod" },
        { model: Cart, as: "cart" }
      ]
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE BOOKING
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ error: "Booking not found" });

    await booking.destroy();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
