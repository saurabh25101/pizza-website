const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();
const Order = require('./models/ordermodel.js');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// CORS setup
const corsOptions = {
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:3003'],
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Allow credentials if needed
};
app.use(cors(corsOptions));


// Checkout route
app.post('/checkout', async (req, res) => {
    const { customerName, email, address, phone, paymentMethod, items, total } = req.body;

    try {
        // Save the order to the database
        const order = new Order({
            customerName,
            email,
            address,
            phone,
            paymentMethod,
            items,
            total
        });

        await order.save();

        console.log('Order saved:', order);

        // Create transporter for sending email
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // Prepare email for the customer
        const customerMailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Order Confirmation',
            html: `<h3>Your Order Confirmation</h3>
                   <p>Thank you for your order, ${customerName}.</p>
                   <p>Order details:</p>
                   <ul>${items.map(item => `<li>${item.name} - ${item.quantity} x ₹${item.price}</li>`).join('')}</ul>
                   <p>Total: ₹${total}</p>`,
                  
        };

        // Prepare email for the owner
        const ownerMailOptions = {
            from: process.env.EMAIL_USER,
            to: 'saurabhkasaudhan97@gmail.com',
            subject: 'New Order Received',
            html: `<h3>New Order Details</h3>
                   <p>Order placed by ${customerName}.</p>
                   <p>Order details:</p>
                   <ul>${items.map(item => `<li>${item.name} - ${item.quantity} x ₹${item.price}</li>`).join('')}</ul>
                   <p>Total: ₹${total}</p>,
                   <p>phone:${phone}</p>
                   <p>address:${address}<p>`
        };

        // Send emails to customer and owner
        await transporter.sendMail(customerMailOptions);
        console.log('Customer confirmation email sent.');
        await transporter.sendMail(ownerMailOptions);
        console.log('Owner notification email sent.');

        // Send success response
        res.status(200).json({ message: 'Order placed successfully!' });
    } catch (error) {
        console.error('Error placing order:', error);
        res.status(500).json({ message: 'Failed to place the order', error: error.message });
    }
});

// Connect to MongoDB and start the server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
    const port = process.env.PORT || 5500;
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
})
.catch(err => console.error('MongoDB connection error:', err));