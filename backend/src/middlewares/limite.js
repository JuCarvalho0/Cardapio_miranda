// Limita quantas requisições cada endereço IP pode fazer em um intervalo.
module.exports = function (maximo, minutos, mensagem) {
  const acessos = new Map();
  const janela = minutos * 60 * 1000;

  return (req, res, next) => {
    const ip = req.headers['cf-connecting-ip'] || req.ip;
    const agora = Date.now();

    for (const [chave, dado] of acessos) {
      if (agora > dado.fim) acessos.delete(chave);
    }

    const dado = acessos.get(ip) || { total: 0, fim: agora + janela };
    dado.total++;
    acessos.set(ip, dado);

    if (dado.total > maximo) return res.status(429).json({ error: mensagem });
    next();
  };
};
