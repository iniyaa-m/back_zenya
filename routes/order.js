const express = require('express')
const Order = require('../models/Order')
const router = express.Router()

// CREATE ORDER
router.post('/create', async (req, res) => {
  try {
    console.log('Received order data:', req.body)
    
    const { customerName, email, phone, address, items, total, paymentMethod } = req.body
    
    // Validate required fields
    if (!customerName || !email || !items || !total) {
      return res.status(400).json({ error: 'Missing required fields' })
    }
    
    // Generate unique order ID
    const orderId = 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
    
    const order = new Order({
      orderId,
      customerName,
      email,
      phone: phone || '',
      address: address || '',
      items,
      total,
      paymentMethod: paymentMethod || 'card',
      paymentStatus: 'paid',
      status: 'pending'
    })
    
    const savedOrder = await order.save()
    console.log('Order saved successfully:', savedOrder._id)
    
    res.status(201).json({ 
      success: true,
      message: 'Order created successfully', 
      orderId: savedOrder.orderId,
      order: savedOrder 
    })
  } catch (error) {
    console.error('Order creation error:', error)
    res.status(500).json({ 
      success: false,
      error: 'Failed to create order',
      details: error.message 
    })
  }
})

// GET ALL ORDERS (for admin)
router.get('/all', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    res.status(500).json({ error: 'Failed to fetch orders' })
  }
})

module.exports = router