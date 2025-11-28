const { VenuePhoto, Venue } = require("../model");
const { validateVenuePhoto } = require("../validation/validateVenuePhoto");

// GET all venue photos
exports.getAllVenuePhotos = async (req, res) => {
  try {
    const photos = await VenuePhoto.findAll({
      include: {
        model: Venue,
        as: "venue",
      },
    });
    res.status(200).json(photos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// GET single venue photo by id
exports.getVenuePhotoById = async (req, res) => {
  try {
    const photo = await VenuePhoto.findByPk(req.params.id, {
      include: { model: Venue, as: "venue" },
    });
    if (!photo) return res.status(404).json({ message: "VenuePhoto topilmadi" });
    res.status(200).json(photo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE venue photo
exports.createVenuePhoto = async (req, res) => {
  const { error } = validateVenuePhoto(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const photo = await VenuePhoto.create(req.body);
    res.status(201).json(photo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE venue photo
exports.updateVenuePhoto = async (req, res) => {
  const { error } = validateVenuePhoto(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const photo = await VenuePhoto.findByPk(req.params.id);
    if (!photo) return res.status(404).json({ message: "VenuePhoto topilmadi" });

    await photo.update(req.body);
    res.status(200).json(photo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE venue photo
exports.deleteVenuePhoto = async (req, res) => {
  try {
    const photo = await VenuePhoto.findByPk(req.params.id);
    if (!photo) return res.status(404).json({ message: "VenuePhoto topilmadi" });

    await photo.destroy();
    res.status(200).json({ message: "VenuePhoto o‘chirildi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
