const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// Place Order
router.post('/', async (req, res) => {
    try {
        const { userId, items, totalAmount, deliveryAddress, paymentMethod, paymentId, paymentStatus } = req.body;

        if (!userId) {
            return res.status(400).json({ message: 'UserId is required' });
        }

        const newOrder = new Order({
            userId,
            items,
            totalAmount,
            deliveryAddress,
            paymentMethod,
            paymentId,
            paymentStatus
        });

        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (error) {
        console.error('Order Placement Error:', error);
        res.status(500).json({ message: 'Error placing order', error: error.message });
    }
});

// Get User Orders
router.get('/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders' });
    }
});

module.exports = router;
