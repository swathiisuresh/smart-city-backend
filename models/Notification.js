// models/notificationModel.js
const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' }, // The Officer
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },    // The Admin
    taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'tasks' },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('notifications', notificationSchema);