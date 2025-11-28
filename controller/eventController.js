const { Event, Customer, EventType, HumanCategory, Venue, Lang } = require("../model");

// CREATE Event
exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    console.error("❌ Event creation error:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET all Events with related info
exports.getAllEvents = async (req, res) => {
  try {
const events = await Event.findAll({
  include: [
    { model: Customer, as: "customer" },
    { model: EventType, as: "eventType" },
    { model: HumanCategory, as: "humanCategory" },
    { model: Venue, as: "venue" }
  ]
});


    res.status(200).json(events);
  } catch (err) {
    console.error("❌ Get events error:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET single Event by ID with related info
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [
        { model: Customer, as: "customer", attributes: ["id", "first_name", "last_name", "phone", "email"] },
        { model: EventType, as: "eventType", attributes: ["id", "name"] },
        { model: HumanCategory, as: "humaCategory", attributes: ["id", "name"] },
        { model: Venue, as: "venue", attributes: ["id", "name", "address"] },
        { model: Lang, as: "language", attributes: ["id", "name"] }
      ],
      attributes: ["id", "name", "start_date", "start_time", "finish_date", "finish_time", "release_date"]
    });

    if (!event) return res.status(404).json({ message: "Event not found" });

    res.status(200).json(event);
  } catch (err) {
    console.error("❌ Get event by ID error:", err);
    res.status(500).json({ error: err.message });
  }
};

// UPDATE Event
exports.updateEvent = async (req, res) => {
  try {
    const [updated] = await Event.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: "Event not found" });

    const updatedEvent = await Event.findByPk(req.params.id, {
      include: [
        { model: Customer, as: "customer", attributes: ["id", "first_name", "last_name", "phone", "email"] },
        { model: EventType, as: "eventType", attributes: ["id", "name"] },
        { model: HumanCategory, as: "humaCategory", attributes: ["id", "name"] },
        { model: Venue, as: "venue", attributes: ["id", "name", "address"] },
        { model: Lan, as: "language", attributes: ["id", "name"] }
      ],
      attributes: ["id", "name", "start_date", "start_time", "finish_date", "finish_time", "release_date"]
    });

    res.status(200).json(updatedEvent);
  } catch (err) {
    console.error("❌ Update event error:", err);
    res.status(500).json({ error: err.message });
  }
};

// DELETE Event
exports.deleteEvent = async (req, res) => {
  try {
    const deleted = await Event.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: "Event not found" });

    res.status(200).json({ message: "Event deleted successfully" });
  } catch (err) {
    console.error("❌ Delete event error:", err);
    res.status(500).json({ error: err.message });
  }
};
