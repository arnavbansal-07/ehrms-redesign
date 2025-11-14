const router = require('express').Router();

router.use('/contact', require('./contactRoutes'));
router.use('/feedback', require('./feedbackRoutes'));
router.use('/data', require('./dataRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/analytics', require('./analyticsRoutes'));

module.exports = router;

