const notificationController = require('../controllers/notificationController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// Add this line
router.get('/api/officer/notifications', jwtMiddleware, (req, res) => {
    // Temporary response so you don't get a 404
    res.status(200).json([]); 
});