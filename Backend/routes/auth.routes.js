// routes/auth.routes.js

const express = require('express');
const authController = require('../controllers/auth.controller');

const router = express.Router();

router.post('/signup', authController.signup);
router.post('/login', authController.login);

router.post('/forgot-password', authController.forgotPassword);
// Serve the reset password page on GET request
router.get('/reset-password/:token', authController.resetPasswordPage);
// Handle the password update on POST request
router.post('/reset-password/:token', authController.resetPassword);

module.exports = router;