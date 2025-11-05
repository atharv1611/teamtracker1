const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'worker'], default: 'worker' },
    createdAt: { type: Date, default: Date.now }
});

// Prevent model overwrite error
module.exports = mongoose.models.User || mongoose.model('User', userSchema);
