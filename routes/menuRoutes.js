const express = require('express');
const MenuItem = require('../models/MenuItem');

const router = express.Router();

// Get Menu Items (Filter by time/category if needed)
router.get('/', async (req, res) => {
    try {
        const items = await MenuItem.find({ isAvailable: true });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching menu' });
    }
});

// Seed Menu (Dev only)
router.post('/seed', async (req, res) => {
    try {
        const count = await MenuItem.countDocuments();
        if (count > 0) return res.json({ message: 'Menu already seeded' });

        const items = [
            { name: 'Idli', price: 20, category: 'Morning', description: 'Soft steamed rice cakes', isVeg: true },
            { name: 'Dosa', price: 40, category: 'Morning', description: 'Crispy rice pancake', isVeg: true },
            { name: 'Pongal', price: 45, category: 'Morning', description: 'Rice and lentil porridge', isVeg: true },
            { name: 'Bajji', price: 15, category: 'Evening', description: 'Fried fritters', isVeg: true },
            { name: 'Samosa', price: 15, category: 'Evening', description: 'Stuffed pastry', isVeg: true },
            { name: 'Parotta', price: 25, category: 'Night', description: 'Layered flatbread', isVeg: true },
            { name: 'Fried Rice', price: 100, category: 'Night', description: 'Indo-Chinese rice', isVeg: true },
            { name: 'Chicken Gravy', price: 120, category: 'Night', description: 'Spicy chicken curry', isVeg: false },
        ];

        await MenuItem.insertMany(items);
        res.json({ message: 'Menu seeded successfully', items });
    } catch (error) {
        res.status(500).json({ message: 'Error seeding menu' });
    }
});

module.exports = router;
