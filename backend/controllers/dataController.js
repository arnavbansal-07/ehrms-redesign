const { portalStats, quickActions, announcements, insightCards } = require('../utils/staticData');
const asyncHandler = require('../utils/asyncHandler');

const getPortalData = asyncHandler(async (_req, res) => {
  res.json({
    success: true,
    data: {
      stats: portalStats,
      quickActions,
      announcements,
      insights: insightCards
    }
  });
});

module.exports = {
  getPortalData
};

