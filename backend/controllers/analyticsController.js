const User = require('../models/userModel');

exports.getAnalytics = (_req, res) => {
  User.getAnalytics((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
}; 