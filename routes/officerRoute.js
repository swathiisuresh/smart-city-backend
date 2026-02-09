const express = require('express');
const router = express.Router();
const { getOfficerTasks } = require('../controllers/officerController');
const { protect, authorize } = require('../middleware/authMiddleware');

// This matches: /api/officer/tasks
router.get('/tasks', protect, authorize('officer'), getOfficerTasks);

module.exports = router;