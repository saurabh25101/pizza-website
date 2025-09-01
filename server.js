const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();
const Order = require('./models/ordermodel.js');

const app = express();
app.use(express.json());

const corsOptions = {
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:3003'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
app.use(cors(corsOptions));

// Place Order Route
app.post('/checkout', async (req, res) => {
  const { customerName, email, address, phone, paymentMethod, items, total } = req.body;

  try {
    // Save order to DB
    const order = new Order({
      customerName,
      email,
      address,
      phone,
      paymentMethod,
      items,
      total,
    });
    await order.save();
    // Checkout route - order save karta hai
app.post('/checkout', async (req, res) => {
  try {
    const orderData = req.body;
    const newOrder = new Order(orderData);
    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: 'Order placed successfully!',
      trackingId: savedOrder._id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to place order' });
  }
});

// Track order route - order details fetch karta hai trackingId se
app.get('/track-order/:id', async (req, res) => {
  try {
    const orderId = req.params.id;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      trackingId: order._id,
      customerName: order.customerName,
      status: 'Order confirmed', // agar status rakhna ho to yahan update kar sakte ho
      createdAt: order.createdAt,
      total: order.total,
      items: order.items
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching order' });
  }
});

    // Create transporter for sending email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,  // tumhara gmail address
        pass: process.env.EMAIL_PASS,  // app password ya gmail password
      },
    });

    // Email to Customer (confirmation)
    const customerMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,  // customer ka email jo frontend se aaya
      subject: 'Order Confirmation - One Plus Pizza',
      html: `
        <h2>Thank you for your order, ${customerName}!</h2>
        <p>Your order has been received and is being prepared.</p>

        <p><strong>Tracking ID:</strong> ${order._id}</p>

        <h3>Your Order:</h3>
        <ul>
          ${items.map(item => `<li>${item.name} - ${item.quantity} x ₹${item.price}</li>`).join('')}
        </ul>

        <p><strong>Total Amount:</strong> ₹${total}</p>
        <p>We will deliver to: <strong>${address}</strong></p>

        <p>📞 For any help, contact: 8009233771</p>
        <p>🍕 One Plus Pizza Team</p>
      `,
    };

    // Email to Owner (notification)
    const ownerMailOptions = {
      from: process.env.EMAIL_USER,
      to: 'saurabhkasaudhan97@gmail.com',  // owner ka email
      subject: 'New Order Received',
      html: `
        <h2>New Order from ${customerName}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Address:</strong> ${address}</p>

        <h3>Items Ordered:</h3>
        <ul>
          ${items.map(item => `<li>${item.name} - ${item.quantity} x ₹${item.price}</li>`).join('')}
        </ul>

        <p><strong>Total:</strong> ₹${total}</p>
      `,
    };

    // Send emails
    await transporter.sendMail(customerMailOptions);
    console.log('Customer confirmation email sent.');

    await transporter.sendMail(ownerMailOptions);
    console.log('Owner notification email sent.');

    // Send response with trackingId
    res.status(200).json({
      message: 'Order placed successfully!',
      trackingId: order._id,  // unique order id from MongoDB
    });

  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'Failed to place the order', error: error.message });
  }
});

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    const port = process.env.PORT || 3003;
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch(err => console.error('MongoDB connection error:', err));




  //payemnt 
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
    key_id: 'rzp_test_Kt34XG1qD2xm16',  // Tumhari test key id yaha daal do
    key_secret: ' uCU2Kv6J9CRkiie36T8QBCVD'   // Ye tumhare Razorpay dashboard se milega, test mode me secret key
});

app.post('/create-order', async (req, res) => {
    const { amount } = req.body;  // amount in rupees
    const options = {
        amount: amount * 100,     // paise me convert karo (₹100 = 10000 paise)
        currency: "INR",
        receipt: "receipt_order_12345",
    };
    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error creating order');
    }
});
