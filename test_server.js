console.log('Starting test server...');
try {
    const express = require('express');
    console.log('Express loaded');
    const dotenv = require('dotenv');
    console.log('Dotenv loaded');
    dotenv.config();
    console.log('Dotenv config done');
    const mongoose = require('mongoose');
    console.log('Mongoose loaded');
    const authRoutes = require('./routes/authRoutes');
    console.log('Auth routes loaded');
    const menuRoutes = require('./routes/menuRoutes');
    console.log('Menu routes loaded');
    const orderRoutes = require('./routes/orderRoutes');
    console.log('Order routes loaded');
} catch (e) {
    console.error('Error:', e);
}
console.log('Done');
