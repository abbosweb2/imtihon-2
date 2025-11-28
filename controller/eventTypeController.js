const { EventType } = require("../model");
const { validateEventType } = require("../validation/validateEventType");

// GET all event types (oddiy)
exports.getAllEventTypes = async (req, res) => {
  try {
    const types = await EventType.findAll(); // include yo‘q
    res.status(200).json(types);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET by id (oddiy)
exports.getEventTypeById = async (req, res) => {
  try {
    const type = await EventType.findByPk(req.params.id); // include yo‘q
    if (!type) return res.status(404).json({ message: "EventType topilmadi" });
    res.status(200).json(type);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE event type
exports.createEventType = async (req, res) => {
  const { error } = validateEventType(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const type = await EventType.create(req.body);
    res.status(201).json(type);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE event type
exports.updateEventType = async (req, res) => {
  const { error } = validateEventType(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const type = await EventType.findByPk(req.params.id);
    if (!type) return res.status(404).json({ message: "EventType topilmadi" });

    await type.update(req.body);
    res.status(200).json(type);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE event type
exports.deleteEventType = async (req, res) => {
  try {
    const type = await EventType.findByPk(req.params.id);
    if (!type) return res.status(404).json({ message: "EventType topilmadi" });

    await type.destroy();
    res.status(200).json({ message: "EventType o‘chirildi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
