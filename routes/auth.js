const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');


router.get('/signup', (req, res) => res.render('signup'));


router.post('/signup', async (req, res) => {
    const { username, email, password, role } = req.body;

    try {
        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.send('User already exists with this email.');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ username, email, password: hashedPassword, role });
        res.redirect('/login');
    } catch (err) {
        console.error('Signup Error:', err);
        res.status(500).send('Internal Server Error');
    }
});


router.get('/login', (req, res) => res.render('login'));


router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.send('No user found with this email.');

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.send('Incorrect password.');

        
        req.session.user = {
            _id: user._id,
            username: user.username,
            role: user.role
        };

       
        res.redirect(user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).send('Internal Server Error');
    }
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('Logout Error:', err);
            return res.send('Error logging out.');
        }
        res.redirect('/login');
    });
});

module.exports = router;
