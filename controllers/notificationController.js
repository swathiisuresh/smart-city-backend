const Notification = require('../models/notificationModel');

exports.getOfficerNotifications = async (req, res) => {
    const officerId = req.payload; // From JWT
    try {
        const alerts = await Notification.find({ recipientId: officerId }).sort({ createdAt: -1 });
        res.status(200).json(alerts);
    } catch (err) {
        res.status(500).json("Could not fetch alerts");
    }
};