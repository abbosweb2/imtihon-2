const { Seat, Venue, Seat_type } = require("../model");
const validateSeat = require("../validation/seatValidation");

// CREATE
exports.createSeat = async (req, res) => {
  const { error } = validateSeat(req.body);
  if (error) return res.status(400).json({ error: error.details.map(d => d.message).join(", ") });

  try {
    const seat = await Seat.create(req.body);
    res.status(201).json(seat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
exports.getSeats = async (req, res) => {
  try {
    const list = await Seat.findAll({
      include: [
        { model: Venue, as: "venue" },       // Venue haqidagi ma'lumotlar
        { model: Seat_type, as: "seat_type" } // Seat_type haqidagi ma'lumotlar
      ]
    });
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET BY ID
exports.getSeatById = async (req, res) => {
  try {
    const seat = await Seat.findOne({
      where: { id: req.params.id },
      include: [
        { model: Venue, as: "venue" },
        { model: Seat_type, as: "seat_type" }
      ]
    });

    if (!seat) return res.status(404).json({ error: "Seat not found" });

    res.status(200).json(seat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateSeat = async (req, res) => {
  const { error } = validateSeat(req.body);
  if (error) return res.status(400).json({ error: error.details.map(d => d.message).join(", ") });

  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).json({ error: "Seat not found" });

    await seat.update(req.body);
    res.status(200).json(seat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteSeat = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).json({ error: "Seat not found" });

    const oldData = seat.toJSON();
    await seat.destroy();
    res.status(200).json(oldData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
