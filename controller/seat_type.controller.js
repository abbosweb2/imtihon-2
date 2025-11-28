const { Seat_type } = require("../model");
const validateSeat_type = require("../validation/seat_type.validation");

// GET all
exports.getSeatTypes = async (req, res) => {
  try {
    const list = await Seat_type.findAll();
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
exports.createSeatType = async (req, res) => {
  const { error } = validateSeat_type(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const created = await Seat_type.create({ name: req.body.name });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE by name
exports.updateSeatType = async (req, res) => {
  const { error } = validateSeat_type(req.body);
  if (error) return res.status(400).json({ errors: error.details });

  try {
    const existed = await Seat_type.findOne({ where: { name: req.params.name } });
    if (!existed) return res.status(404).json({ error: "Not found" });

    await existed.update({ name: req.body.name });
    res.status(200).json(existed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE by name
exports.deleteSeatType = async (req, res) => {
  try {
    const existed = await Seat_type.findOne({ where: { name: req.params.name } });
    if (!existed) return res.status(404).json({ error: "Not found" });

    const oldData = existed.toJSON();
    await existed.destroy();

    res.status(200).json(oldData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
