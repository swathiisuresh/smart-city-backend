const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['citizen', 'officer', 'admin'], default: 'citizen' },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',
        default: null
    },
    status: {
        type: String,
        enum: ['Active', 'Blocked', 'Pending'],
        default: 'Active'
    },
    isPremium: { type: Boolean, default: false }
    
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);