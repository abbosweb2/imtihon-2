const { District, Region } = require("../model");

// Create a new district
exports.createDistrict = async (req, res) => {
  try {
    const { name, region_id } = req.body;
    const district = await District.create({ name, region_id });
    res.status(201).json(district);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// Get all districts
exports.getAllDistricts = async (req, res) => {
  try {
    const districts = await District.findAll({
      include: [
        {
          model: Region,
          as: "region",
          attributes: ["id", "name"],
        },
      ],
    });
    res.status(200).json(districts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// Get district by id
exports.getDistrictById = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id, {
      include: [
        {
          model: Region,
          as: "region",
          attributes: ["id", "name"],
        },
      ],
    });
    if (!district) return res.status(404).json({ message: "District not found" });
    res.status(200).json(district);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// Update district
exports.updateDistrict = async (req, res) => {
  try {
    const { name, region_id } = req.body;
    const district = await District.findByPk(req.params.id);
    if (!district) return res.status(404).json({ message: "District not found" });

    district.name = name || district.name;
    district.region_id = region_id || district.region_id;

    await district.save();
    res.status(200).json(district);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// Delete district
exports.deleteDistrict = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id);
    if (!district) return res.status(404).json({ message: "District not found" });

    await district.destroy();
    res.status(200).json({ message: "District deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
