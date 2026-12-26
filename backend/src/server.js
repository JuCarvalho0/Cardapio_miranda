const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const orderRoutes = require('./routes/order.routes');

require('dotenv').config();

const app = express();
app.set('trust proxy', 1); // o Render fica na frente do servidor

app.use(cors({
  origin: [
    'https://cardapiomiranda-frontend.vercel.app',
    'https://cardapiomiranda-frontend-hkzu.vercel.app',
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:3000'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// ===== ROTAS =====
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/settings', require('./routes/settings.routes'));
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => res.json({ status: 'ok' }));

// ===== TRATAMENTO DE ERRO =====
app.use((err, req, res, next) => {
  console.error("❌ ERRO NO SERVIDOR:", err);

  if (err.message && (err.message.includes('Cloudinary') || err.message.includes('Multer'))) {
    return res.status(400).json({ error: `Erro no upload: ${err.message}` });
  }

  res.status(err.status || 500).json({ error: err.message || 'Erro interno' });
});

// ===== START =====
const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI não definida nas variáveis de ambiente');
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log('✅ MongoDB conectado');

    app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
  } catch (err) {
    console.error('❌ Falha ao conectar no MongoDB:', err.message);
    process.exit(1);
  }
};

startServer();