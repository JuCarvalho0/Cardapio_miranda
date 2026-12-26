const mongoose = require('mongoose');
module.exports = mongoose.model('User', new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  tokenVersion: { type: Number, default: 0 }, // aumenta ao sair, derrubando os logins
}, { timestamps: true }));