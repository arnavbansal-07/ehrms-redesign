const AnalyticsEvent = require('../models/Analytics');
const asyncHandler = require('../utils/asyncHandler');

const logEvent = asyncHandler(async (req, res) => {
  const { eventType, page, metadata } = req.body;

  if (!eventType) {
    res.status(400);
    throw new Error('eventType is required.');
  }

  const event = await AnalyticsEvent.create({
    eventType,
    page,
    metadata,
    ipAddress: req.ip,
    userAgent: req.get('user-agent')
  });

  res.status(201).json({
    success: true,
    eventId: event._id
  });
});

const listEvents = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 50;
  const events = await AnalyticsEvent.find()
    .sort({ createdAt: -1 })
    .limit(limit);

  res.json({
    success: true,
    count: events.length,
    events
  });
});

module.exports = {
  logEvent,
  listEvents
};

