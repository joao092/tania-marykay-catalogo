const jwt = require('jsonwebtoken');

// Protege as rotas administrativas: exige um token válido no cookie httpOnly.
function exigirAdmin(req, res, next) {
  const token = req.cookies && req.cookies.token;
  if (!token) {
    return res.status(401).json({ erro: 'Acesso restrito. Faça login.' });
  }
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (e) {
    return res.status(401).json({ erro: 'Sessão inválida ou expirada.' });
  }
}

module.exports = { exigirAdmin };
