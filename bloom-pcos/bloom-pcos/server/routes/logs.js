const express = require('express');
const router  = express.Router();
const { getLogs, upsertLog, deleteLog, getStats } = require('../controllers/logController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/stats',  getStats);
router.get('/',       getLogs);
router.post('/',      upsertLog);
router.delete('/:date', deleteLog);

module.exports = router;
