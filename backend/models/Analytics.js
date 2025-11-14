const { Schema, model } = require('mongoose');

const analyticsSchema = new Schema(
  {
    eventType: {
      type: String,
      required: true,
      trim: true
    },
    page: {
      type: String,
      trim: true
    },
    metadata: {
      type: Schema.Types.Mixed
    },
    ipAddress: {
      type: String,
      trim: true
    },
    userAgent: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = model('AnalyticsEvent', analyticsSchema);

