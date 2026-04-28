import dotenv from 'dotenv';
dotenv.config();

import Stripe from 'stripe';
import orderModel from '../models/orderModel.js';
import userModel from '../models/userModel.js';

const delivery = 2;

// Create stripe AFTER dotenv loads
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const placeOrder = async (req, res) => {
  try {
    const order = await orderModel.create({
      userId: req.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address
    });

    const line_items = req.body.items.map((i) => ({
      price_data: {
        currency: 'cad',
        product_data: {
          name: i.name
        },
        unit_amount: Math.round(i.price * 100)
      },
      quantity: i.quantity
    }));

    line_items.push({
      price_data: {
        currency: 'cad',
        product_data: {
          name: 'Delivery Charges'
        },
        unit_amount: delivery * 100
      },
      quantity: 1
    });

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/verify?success=true&orderId=${order._id}`,
      cancel_url: `${process.env.FRONTEND_URL}/verify?success=false&orderId=${order._id}`
    });

    await userModel.findByIdAndUpdate(req.userId, {
      cartData: {}
    });

    res.json({
      success: true,
      session_url: session.url
    });

  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

export const verifyOrder = async (req, res) => {
  try {
    const { orderId, success } = req.body;

    if (success === true || success === 'true') {
      await orderModel.findByIdAndUpdate(orderId, {
        payment: true
      });

      return res.json({
        success: true,
        message: 'Payment verified'
      });
    }

    await orderModel.findByIdAndDelete(orderId);

    res.json({
      success: false,
      message: 'Payment failed'
    });

  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

export const userOrders = async (req, res) => {
  try {
    const data = await orderModel.find({
      userId: req.userId
    }).sort({ date: -1 });

    res.json({ success: true, data });

  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

export const listOrders = async (req, res) => {
  try {
    const data = await orderModel.find({}).sort({ date: -1 });

    res.json({ success: true, data });

  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

export const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status
    });

    res.json({
      success: true,
      message: 'Status updated'
    });

  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};