const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Performance = require('../models/Performance');
const Task = require('../models/Task');


function isWorker(req, res, next) {
    if (req.session.user?.role === 'worker') return next();
    res.redirect('/login');
}


router.get('/dashboard', isWorker, async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.session.user._id });
        res.render('dashboard', { user: req.session.user, tasks });
    } catch (err) {
        console.error('Error loading dashboard:', err);
        res.status(500).send('Internal Server Error');
    }
});


router.post('/attendance', isWorker, async (req, res) => {
    try {
        await Attendance.create({ userId: req.session.user._id });
        res.redirect('/user/dashboard');
    } catch (err) {
        console.error('Error submitting attendance:', err);
        res.status(500).send('Internal Server Error');
    }
});


router.post('/performance', isWorker, async (req, res) => {
    const { goals, performance } = req.body;
    try {
        await Performance.create({
            userId: req.session.user._id,
            goals,
            performance
        });
        res.redirect('/user/dashboard');
    } catch (err) {
        console.error('Error submitting performance:', err);
        res.status(500).send('Internal Server Error');
    }
});

router.get('/attendance-history', isWorker, async (req, res) => {
    try {
        const records = await Attendance.find({ userId: req.session.user._id }).sort({ date: -1 });
        res.render('attendance-history', { records });
    } catch (err) {
        console.error('Error fetching attendance history:', err);
        res.status(500).send('Internal Server Error');
    }s
});


router.get('/tasks', isWorker, async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.session.user._id });
        res.render('task', { tasks });
    } catch (err) {
        console.error('Error loading tasks:', err);
        res.status(500).send('Internal Server Error');
    }
});


router.post('/complete-task/:id', isWorker, async (req, res) => {
    try {
        const taskId = req.params.id;
        await Task.findByIdAndUpdate(taskId, {
            status: 'Completed',
            completedAt: new Date()
        });
        res.redirect('/user/tasks');
    } catch (err) {
        console.error('Error completing task:', err);
        res.status(500).send('Internal Server Error');
    }
});

module.exports = router;
