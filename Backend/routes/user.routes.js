// routes/user.routes.js

const express = require('express');
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

// This route is protected. Only logged-in users can access it.
router.get('/me', authMiddleware.protect, userController.getUserDetails);

module.exports = router;