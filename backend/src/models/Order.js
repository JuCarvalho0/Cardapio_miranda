const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  customer: {
    name: { type: String, required: true }
  },
  type: {
    type: String,
    enum: ['delivery', 'pickup'],
    default: 'delivery'
  },
  address: { type: String, default: '' },
  payment: { type: String, default: '' },
  obs: { type: String, default: '' },
  items: [{
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, default: 1 }
  }],
  subtotal: { type: Number, default: 0 },
  fee: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['new', 'done'],
    default: 'new'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);