const Setting = require('../models/Setting');

// GET all settings as a key-value map
const getSettings = async (req, res) => {
  try {
    const settings = await Setting.find({});
    const map = {};
    settings.forEach(s => { map[s.key] = s.value; });
    res.json(map);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update a setting (admin only)
const updateSetting = async (req, res) => {
  const { key, value } = req.body;
  if (!key || !value) {
    return res.status(400).json({ message: 'Key and value are required' });
  }
  try {
    const setting = await Setting.findOneAndUpdate(
      { key },
      { value },
      { upsert: true, new: true }
    );
    res.json(setting);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSettings, updateSetting };
