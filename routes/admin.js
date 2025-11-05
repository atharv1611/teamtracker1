const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const User = require('../models/User');
const Attendance = require('../models/Attendance');
const Performance = require('../models/Performance');

// Middleware to protect admin routes
function isAdmin(req, res, next) {
    if (req.session.user?.role === 'admin') return next();
    res.redirect('/login');
}

// ✅ Admin Dashboard
router.get('/dashboard', isAdmin, async (req, res) => {
    try {
        const users = await User.find({ role: 'worker' });
        const tasks = await Task.find().populate('userId');
        res.render('admin-dashboard', {
            admin: req.session.user,
            users,
            tasks
        });
    } catch (err) {
        console.error('Error loading admin dashboard:', err);
        res.send('Error loading dashboard');
    }
});

// ✅ Assign Task
router.post('/assign-task', isAdmin, async (req, res) => {
    try {
        const { userId, title, description, deadline } = req.body;
        await Task.create({ userId, title, description, deadline });
        res.redirect('/admin/dashboard');
    } catch (err) {
        console.error('Error assigning task:', err);
        res.send('Error assigning task');
    }
});

// ✅ View Attendance & Performance Reports
router.get('/reports', isAdmin, async (req, res) => {
    try {
        const attendance = await Attendance.find().populate('userId');
        const performance = await Performance.find().populate('userId');
        res.render('reports', { attendance, performance });
    } catch (err) {
        console.error('Error loading reports:', err);
        res.send('Error loading reports');
    }
});

module.exports = router;
