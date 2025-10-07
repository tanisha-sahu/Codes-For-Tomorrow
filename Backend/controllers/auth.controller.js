const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const sendEmail = require("../services/email.service");

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id);

  user.password = undefined;

  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

exports.signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res
        .status(400)
        .json({
          status: "fail",
          message: "Please provide all required fields.",
        });
    }

    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password,
    });

    createSendToken(newUser, 201, res);
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error
      return res
        .status(409)
        .json({ status: "fail", message: "Email already exists." });
    }
    res
      .status(500)
      .json({ status: "error", message: "An internal server error occurred." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1) Check if email and password exist
    if (!email || !password) {
      return res
        .status(400)
        .json({
          status: "fail",
          message: "Please provide email and password!",
        });
    }
    // 2) Check if user exists && password is correct
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.correctPassword(password, user.password))) {
      return res
        .status(401)
        .json({ status: "fail", message: "Incorrect email or password" });
    }

    // 3) If everything ok, send token to client
    createSendToken(user, 200, res);
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", message: "An internal server error occurred." });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    // 1) Get user based on POSTed email
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res
        .status(404)
        .json({
          status: "fail",
          message: "There is no user with that email address.",
        });
    }
   
    // 2) Generate the random reset token
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });
   
    // 3) Send it to user's email
    // NOTE: In a real app, use your actual domain
    const resetURL = `${req.protocol}://${req.get(
      "host"
    )}/api/auth/reset-password/${resetToken}`;

    const message = `Forgot your password? Submit a PATCH request with your new password and passwordConfirm to: ${resetURL}.\nIf you didn't forget your password, please ignore this email! This link is valid for 5 minutes.`;

    try {
      await sendEmail({
        email: user.email,
        subject: "Your password reset token (valid for 5 min)",
        message,
      });
  
      res.status(200).json({
        status: "success",
        message: "Token sent to email!",
      });
    } catch (err) {
      // THIS IS THE CRUCIAL LINE
      console.error("ERROR SENDING EMAIL:", err);

      user.passwordResetToken = undefined;
      user.passwordResetExpires = undefined;
      await user.save({ validateBeforeSave: false });

      return res
        .status(500)
        .json({
          status: "error",
          message: "There was an error sending the email. Try again later!",
        });
    }
  } catch (error) {
   
    res
      .status(500)
      .json({ status: "error", message: "An internal server error occurred." });
  }
};

// This function serves the HTML page
exports.resetPasswordPage = (req, res) => {
  res.sendFile("reset-password.html", { root: "public" });
};

exports.resetPassword = async (req, res) => {
  try {
    // 1) Get user based on the token
    const hashedToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    });

    // 2) If token has not expired, and there is a user, set the new password
    if (!user) {
      return res
        .status(400)
        .json({ status: "fail", message: "Token is invalid or has expired." });
    }

    if (!req.body.password || req.body.password.length < 6) {
      return res
        .status(400)
        .json({
          status: "fail",
          message: "Password must be at least 6 characters long.",
        });
    }

    user.password = req.body.password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    // 3) Log the user in, send JWT
    createSendToken(user, 200, res);
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", message: "An internal server error occurred." });
  }
};
