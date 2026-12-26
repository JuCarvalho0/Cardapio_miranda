const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middlewares/auth');
const limite = require('../middlewares/limite');

const limiteLogin = limite(10, 15, 'Muitas tentativas. Aguarde 15 minutos.');

router.post('/login', limiteLogin, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ error: 'Credenciais inválidas' });
    const token = jwt.sign({ id: user._id, v: user.tokenVersion || 0 }, process.env.JWT_SECRET, { expiresIn: '12h' });
    res.json({ token });
  } catch { res.status(500).json({ error: 'Erro no servidor' }); }
});

router.post('/logout', auth, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.userId, { $inc: { tokenVersion: 1 } });
    res.json({ ok: true });
  } catch { res.status(500).json({ error: 'Erro no servidor' }); }
});

module.exports = router;