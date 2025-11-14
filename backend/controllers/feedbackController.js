const Feedback = require('../models/Feedback');
const asyncHandler = require('../utils/asyncHandler');

const submitFeedback = asyncHandler(async (req, res) => {
  const { name, email, rating, comments, context } = req.body;

  if (!rating) {
    res.status(400);
    throw new Error('Rating is required.');
  }

  const feedback = await Feedback.create({
    name,
    email,
    rating,
    comments,
    context
  });

  res.status(201).json({
    success: true,
    feedback
  });
});

module.exports = {
  submitFeedback
};

