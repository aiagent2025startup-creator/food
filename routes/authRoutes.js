const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { email, password, name, phone } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = new User({ email, password: hashedPassword, name, phone });
        await user.save();

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({ token, user: { id: user._id, email: user.email, name: user.name, phone: user.phone, savedAddresses: user.savedAddresses } });
    } catch (error) {
        console.error('Register Error:', error);
        res.status(500).json({ message: 'Something went wrong', error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(200).json({ token, user: { id: user._id, email: user.email, name: user.name, phone: user.phone, savedAddresses: user.savedAddresses } });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Something went wrong', error: error.message });
    }
});

// Save Address
router.put('/address', async (req, res) => {
    // Middleware should verify token ideally, simplifying for now but we can extract userId from header if we add middleware
    // For now expecting userId in body for simplicity, will add auth middleware later
    const { userId, address, lat, lng, label } = req.body;
    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.savedAddresses.push({ address, lat, lng, label });
        await user.save();

        res.status(200).json({ savedAddresses: user.savedAddresses });
    } catch (error) {
        console.error('Address Error:', error);
        res.status(500).json({ message: 'Failed to save address', error: error.message });
    }
});

module.exports = router;
