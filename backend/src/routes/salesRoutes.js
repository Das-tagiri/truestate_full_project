const router = require('express').Router();
const { getSales } = require('../controllers/salesController');

router.get('/', getSales);

module.exports = router;
