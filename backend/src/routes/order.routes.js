const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middlewares/auth');
const limite = require('../middlewares/limite');
const Product = require('../models/Product');

const TAXA_ENTREGA = 5; // mesmo valor de DELIVERY_FEE no index.html
const limitePedidos = limite(10, 10, 'Muitos pedidos seguidos. Aguarde alguns minutos.');
const limpar = (nome) => String(nome || '').trim();

/* ===========================
   POST /api/orders  (público)
   Cliente envia o pedido
   =========================== */
router.post('/', limitePedidos, async (req, res) => {
  try {
    // subtotal, taxa e total enviados pelo navegador são ignorados
    const { customer, type, address, payment, obs, items } = req.body;

    if (!customer || !customer.name) {
      return res.status(400).json({ error: 'Nome do cliente é obrigatório.' });
    }
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ error: 'Pedido sem itens ou grande demais.' });
    }

    // Os preços vêm do banco, nunca do navegador
    const produtos = await Product.find({ active: true, unavailable: { $ne: true } });
    const itens = [];
    for (const item of items) {
      const mesmoNome = produtos.filter(p => limpar(p.name) === limpar(item?.name));
      const produto = mesmoNome.find(p => p.price === Number(item?.price)) || mesmoNome[0];
      const qty = Number(item?.qty);
      if (!produto || !Number.isInteger(qty) || qty < 1 || qty > 100) {
        return res.status(400).json({ error: 'Item inválido ou indisponível.' });
      }
      itens.push({ name: produto.name, price: produto.price, qty });
    }

    const tipo = type === 'pickup' ? 'pickup' : 'delivery';
    const subtotal = Math.round(itens.reduce((s, i) => s + i.price * i.qty, 0) * 100) / 100;
    const fee = tipo === 'delivery' ? TAXA_ENTREGA : 0;

    const order = await Order.create({
      customer,
      type: tipo,
      address,
      payment,
      obs,
      items: itens,
      subtotal,
      fee,
      total: subtotal + fee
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