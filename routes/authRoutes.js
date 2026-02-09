const express = require('express');
const router = express.Router();
const { registerUser, loginUser, googleLogin, updateProfile } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google-login', googleLogin);
router.put('/update-profile', updateProfile);
module.exports = router;