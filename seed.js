const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(async () => {
    console.log('MongoDB Connected');
    try {
        await MenuItem.deleteMany({});

        const items = [
            // Morning
            { name: 'Idli Sambar', price: 50, category: 'Morning', description: 'Soft steamed rice cakes with lentil soup', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/idli' },
            { name: 'Masala Dosa', price: 80, category: 'Morning', description: 'Crispy rice crêpe with spiced potato filling', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/dosa' },
            { name: 'Pongal', price: 60, category: 'Morning', description: 'Comforting rice and lentil dish', isVeg: true, imageUrl: 'http://10.0.2.2:5000/images/pongal.jpg' },
            { name: 'Vada', price: 30, category: 'Morning', description: 'Crispy savory fritters', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/vada,food' },

            // Evening
            { name: 'Bajji', price: 25, category: 'Evening', description: 'Hot vegetable fritters', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/fritters,food' },
            { name: 'Coffee', price: 20, category: 'Evening', description: 'Filter Coffee', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/coffee' },
            { name: 'Masala Dosa', price: 80, category: 'Evening', description: 'Crispy rice crêpe', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/dosa' },

            // Night
            { name: 'Chapati', price: 40, category: 'Night', description: 'Whole wheat flatbread', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/roti,chapati' },
            { name: 'Parotta', price: 45, category: 'Night', description: 'Layered flatbread', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/parotta' },
            { name: 'Fried Rice', price: 120, category: 'Night', description: 'Vegetable Fried Rice', isVeg: true, imageUrl: 'https://loremflickr.com/300/300/friedrice' },
        ];

        await MenuItem.insertMany(items);
        console.log('Menu seeded');
    } catch (e) {
        console.error(e);
    } finally {
        mongoose.disconnect(); // Ensure clean exit
        process.exit(0);
    }
}).catch((err) => {
    console.log(err);
    process.exit(1);
});
