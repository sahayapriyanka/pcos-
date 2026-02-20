const express = require('express');
const router  = express.Router();
const { getCycle, setCycle, predict } = require('../controllers/cycleController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/predict', predict);
router.get('/',        getCycle);
router.post('/',       setCycle);

module.exports = router;
