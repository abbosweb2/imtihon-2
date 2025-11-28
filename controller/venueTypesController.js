const { VenueTypes } = require("../model");

exports.create = async (req, res) => {
  try {
    const { venue_id, type_id } = req.body;

    // Duplicate tekshirish
    const exists = await VenueTypes.findOne({ where: { venue_id, type_id } });
    if (exists) return res.status(400).json({ success: false, message: "Bu venue uchun bu tur allaqachon mavjud!" });

    const venueType = await VenueTypes.create({ venue_id, type_id });
    res.status(201).json({ success: true, message: "Muvaffaqiyatli yaratildi", data: venueType });
  } catch (err) {
    console.error("VenueTypes create xatosi:", err);
    res.status(500).json({ success: false, message: "Server xatosi", error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const venueTypes = await VenueTypes.findAll();
    res.status(200).json({ success: true, data: venueTypes });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server xatosi", error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const { venue_id, type_id } = req.params;
    const venueType = await VenueTypes.findOne({ where: { venue_id, type_id } });
    if (!venueType) return res.status(404).json({ success: false, message: "Topilmadi" });
    res.status(200).json({ success: true, data: venueType });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server xatosi", error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { venue_id, type_id } = req.params;
    const { new_type_id } = req.body;

    const venueType = await VenueTypes.findOne({ where: { venue_id, type_id } });
    if (!venueType) return res.status(404).json({ success: false, message: "Topilmadi" });

    // Duplicate tekshirish
    const duplicate = await VenueTypes.findOne({ where: { venue_id, type_id: new_type_id } });
    if (duplicate) return res.status(400).json({ success: false, message: "Bu venue uchun bu tur allaqachon mavjud!" });

    venueType.type_id = new_type_id;
    await venueType.save();
    res.status(200).json({ success: true, message: "Yangilandi", data: venueType });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server xatosi", error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const { venue_id, type_id } = req.params;
    const venueType = await VenueTypes.findOne({ where: { venue_id, type_id } });
    if (!venueType) return res.status(404).json({ success: false, message: "Topilmadi" });

    await venueType.destroy();
    res.status(200).json({ success: true, message: "Muvaffaqiyatli o‘chirildi" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server xatosi", error: err.message });
  }
};
