const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const createUser = asyncHandler(async (req, res) => {
  const { name, email, role, department, status, avatarUrl } = req.body;

  if (!name || !email) {
    res.status(400);
    throw new Error('Name and email are required.');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(409);
    throw new Error('A user with this email already exists.');
  }

  const user = await User.create({
    name,
    email,
    role,
    department,
    status,
    avatarUrl
  });

  res.status(201).json({
    success: true,
    user
  });
});

const getUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({
    success: true,
    count: users.length,
    users
  });
});

module.exports = {
  createUser,
  getUsers
};

