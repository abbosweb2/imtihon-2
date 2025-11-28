const { Ticket, Customer,  Seat, ticed_status } = require("../model");

// CREATE Ticket
exports.createTicket = async (req, res) => {
  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).json(ticket);
  } catch (err) {
    console.error("❌ Create Ticket Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET ALL Tickets
exports.getTickets = async (req, res) => {
  try {
    const tickets = await Ticket.findAll({
      include: [
        { model: Customer, as: "customer" },
        { model: Seat, as: "seat" },
        { model: ticed_status, as: "status" },
      ],
    });

    res.status(200).json(tickets);
  } catch (err) {
    console.error("❌ Get Tickets Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET Ticket by ID (JOIN bilan)
exports.getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: [
        { model: Customer, as: "customer" },
        { model: Seat, as: "seat" },
        { model: ticed_status, as: "status" },
      ],
    });

    if (!ticket)
      return res.status(404).json({ message: "Ticket not found" });

    res.status(200).json(ticket);
  } catch (err) {
    console.error("❌ Get Ticket Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// UPDATE Ticket
exports.updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);

    if (!ticket)
      return res.status(404).json({ message: "Ticket not found" });

    await ticket.update(req.body);

    res.status(200).json(ticket);
  } catch (err) {
    console.error("❌ Update Ticket Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// DELETE Ticket
exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);

    if (!ticket)
      return res.status(404).json({ message: "Ticket not found" });

    await ticket.destroy();

    res.status(200).json({ message: "Ticket deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Ticket Error:", err);
    res.status(500).json({ error: err.message });
  }
};
