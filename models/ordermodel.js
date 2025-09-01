    // orderModel.js    SAURABHss
const mongoose = require('mongoose');

// Define the order schema
const orderSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    items: [
        {
            name: { type: String, required: true },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true },
            
        },
    ],
    total: { type: Number, required: true },
}, { timestamps: true });

// Create and export the Order model
const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
