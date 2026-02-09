const express = require('express');
const router = express.Router();
const { 
    createComplaint, 
    getMyComplaints, 
    getAllComplaints, 
    updateComplaintStatus, getComplaintDetails
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/multerConfig'); // Import your multer config

// 1. GET all complaints (Officers/Admin)
router.get('/all', protect, authorize('officer', 'admin'), getAllComplaints);
// 2. GET citizen's own complaints
router.get('/my', protect, authorize('citizen'), getMyComplaints);
router.get('/details/:id', protect, getComplaintDetails);

// 3. POST a new complaint (MATCHED TO YOUR FRONTEND)
// Added upload.single('imageUrl') to match the FormData key
router.post('/raise', protect, authorize('citizen'), upload.single('imageUrl'), createComplaint);

// 4. PUT (Update) status
router.put('/status/:id', protect, authorize('officer'), updateComplaintStatus);
module.exports = router;