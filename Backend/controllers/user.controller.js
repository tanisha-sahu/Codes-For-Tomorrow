// controllers/user.controller.js

const User = require('../models/user.model');

exports.getUserDetails = async (req, res) => {
  try {
    // req.user is attached from the 'protect' middleware
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ status: 'fail', message: 'User not found.' });
    }

    res.status(200).json({
      status: 'success',
      data: {
        user,
      },
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'An internal server error occurred.' });
  }
};