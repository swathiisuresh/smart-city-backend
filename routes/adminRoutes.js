const express = require('express');
const router = express.Router();
const { assignTask, getAvailableOfficers, createDepartment, getDepartments, updateUserDepartment, getAllUsers, assignOfficerToComplaint, getAdminStats } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Only Admins should access these
router.put('/assign-task', protect, authorize('admin'), assignTask);
router.get('/users', protect, authorize('admin'), getAllUsers);
router.get('/officers', protect, authorize('admin'), getAvailableOfficers);

router.post('/departments', protect, authorize('admin'), createDepartment);
router.get('/departments', protect, authorize('admin'), getDepartments);
router.get('/stats', protect, authorize('admin'), getAdminStats);
router.put('/users/:userId/department', protect, authorize('admin'), updateUserDepartment);
router.put('/complaints/:complaintId/assign', protect, authorize('admin'), assignOfficerToComplaint);
module.exports = router;