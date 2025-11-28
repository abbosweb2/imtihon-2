const { Venue, Region, District } = require("../model");
const { validateVenue } = require("../validation/venueValidation");

// CREATE
exports.createVenue = async (req, res) => {
  const { error } = validateVenue(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const venue = await Venue.create(req.body);
    res.status(201).json(venue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
exports.getVenues = async (req, res) => {
  try {
    const venues = await Venue.findAll({
      include: [
        { model: Region, as: "region" },
        { model: District, as: "district" }
      ]
    });
    res.status(200).json(venues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET BY ID
exports.getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id, {
      include: [
        { model: Region, as: "region" },
        { model: District, as: "district" }
      ]
    });

    if (!venue) return res.status(404).json({ error: "Venue not found" });

    res.status(200).json(venue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateVenue = async (req, res) => {
  const { error } = validateVenue(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const venue = await Venue.findByPk(req.params.id);
    if (!venue) return res.status(404).json({ error: "Venue not found" });

    await venue.update(req.body);
    res.status(200).json(venue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id);
    if (!venue) return res.status(404).json({ error: "Venue not found" });

    await venue.destroy();
    res.status(200).json({ message: "Venue deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
