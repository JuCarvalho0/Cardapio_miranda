const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middlewares/auth');

/* ===========================
   POST /api/orders  (público)
   Cliente envia o pedido
   =========================== */
router.post('/', async (req, res) => {
  try {
    const {
      customer, type, address, payment, obs,
      items, subtotal, fee, total
    } = req.body;

    if (!customer || !customer.name) {
      return res.status(400).json({ error: 'Nome do cliente é obrigatório.' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Pedido sem itens.' });
    }

    const order = await Order.create({
      customer,
      type,
      address,
      payment,
      obs,
      items,
      subtotal,
      fee,
      total
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* ===========================
   GET /api/orders  (protegido)
   Admin lista pedidos
   =========================== */
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(200);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ===========================
   PUT /api/orders/:id/status  (protegido)
   Admin marca como concluído
   =========================== */
router.put('/:id/status', auth, async (req, res) => {
  try {
    const status = req.body.status === 'done' ? 'done' : 'new';
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: 'Pedido não encontrado.' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;