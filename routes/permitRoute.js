const express = require('express');
const router = express.Router();
const { applyForPermit, assignPermitOfficer, reviewPermit, getMyPermits, getPermitStats, deletePermit, getAllPermits, getSinglePermit, updatePermitStatus } = require('../controllers/permitController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/multerConfig')

router.delete('/delete/:id', deletePermit)
router.get('/my', protect, authorize('citizen'), getMyPermits);
router.get('/stats', protect, authorize('admin'), getPermitStats);
router.get('/all', protect, authorize('admin'), getAllPermits);
router.put('/status/:id', protect, authorize('officer'), updatePermitStatus);
router.post('/apply', protect, authorize('citizen'), upload.single('blueprint'), applyForPermit);
// router.delete('/:id', protect, authorize('citizen'), deletePermit);
router.put('/:permitId/assign', protect, authorize('admin'), assignPermitOfficer);
// router.put('/assign/:id', protect, authorize('admin'), assignPermit);
router.put('/review/:id', protect, authorize('officer'), reviewPermit);
// Get specific permit for review
router.get('/details/:id', protect, authorize('officer', 'admin'), getSinglePermit);

module.exports = router;