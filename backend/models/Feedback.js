const { Schema, model } = require('mongoose');

const feedbackSchema = new Schema(
  {
    name: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    comments: {
      type: String,
      trim: true
    },
    context: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = model('Feedback', feedbackSchema);

