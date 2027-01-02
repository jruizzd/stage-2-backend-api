const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/user");
const UnauthorizedError = require("../error-classes/UnauthorizedError");
const NotFoundError = require("../error-classes/NotFoundError");

// Register a new user
const createUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).send({
      name: user.name,
      email: user.email,
    });
  } catch (err) {
    return next(err);
  }
};

// Login user
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return next(new UnauthorizedError("Invalid email or password"));
    }

    const matchedUser = await bcrypt.compare(password, user.password);

    if (!matchedUser) {
      return next(new UnauthorizedError("Invalid email or password"));
    }

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.send({ token });
  } catch (err) {
    return next(err);
  }
};

// Get currently authenticated user
const getCurrentUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return next(new NotFoundError("User not found"));
    }

    return res.send(user);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createUser,
  loginUser,
  getCurrentUser,
};
