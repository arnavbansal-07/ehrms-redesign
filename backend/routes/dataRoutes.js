const router = require('express').Router();
const { getPortalData } = require('../controllers/dataController');

router.get('/', getPortalData);

module.exports = router;

