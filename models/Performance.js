const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    date: { type: Date, default: Date.now },
    goals: String,
    performance: String
});

module.exports = mongoose.model('Performance', performanceSchema);
