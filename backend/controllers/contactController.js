const ContactSubmission = require('../models/Contact');
const asyncHandler = require('../utils/asyncHandler');

const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone, department, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error('Name, email, and message are required.');
  }

  const submission = await ContactSubmission.create({
    name,
    email,
    phone,
    department,
    message
  });

  res.status(201).json({
    success: true,
    submission
  });
});

module.exports = {
  createContact
};

