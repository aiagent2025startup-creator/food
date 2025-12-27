const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [{
        menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['Placed', 'Accepted', 'Out for Delivery', 'Delivered'], default: 'Placed' },
    paymentMethod: { type: String, enum: ['COD', 'Online'], default: 'COD' },
    paymentId: { type: String },
    paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
    deliveryAddress: {
        address: String,
        lat: Number,
        lng: Number
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
