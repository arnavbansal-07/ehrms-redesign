const router = require('express').Router();
const { logEvent, listEvents } = require('../controllers/analyticsController');

router
  .route('/')
  .get(listEvents)
  .post(logEvent);

module.exports = router;

