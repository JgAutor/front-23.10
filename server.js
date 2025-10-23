const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const jwt = require('jsonwebtoken');
const schema = require('./schema');
const { root } = require('./schema');
const { events } = require('./data');

const app = express();
app.use(express.json());

const SECRET_KEY = 'minhaChaveSuperSecreta123';

// Middleware de autenticação
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    if (token && token.length > 10) {
      req.user = { id: 1, name: 'Usuário Autenticado' };
      return next();
    }
  }
  return res.status(401).send({ message: 'Acesso negado. Token JWT ausente ou inválido.' });
};

// Endpoint protegido (REST)
app.get('/eventos', authMiddleware, (req, res) => {
  res.json({ data: events, user: req.user });
});

// Login (gera token)
app.post('/login', (req, res) => {
  const payload = { userId: 1, username: 'teste_user' };
  const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
  res.json({ token, message: 'Login bem-sucedido' });
});

// GraphQL
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

app.listen(4000, () => {
  console.log('🚀 Servidor rodando em http://localhost:4000');
});
