const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

const authRoutes = require('./routes/authroutes');
const usersRoutes = require('./routes/usersroutes');
const rolesRoutes = require('./routes/rolesroutes');
const apprenticesRoutes = require('./routes/apprenticesroutes');
const gruposRoutes = require('./routes/gruposroutes');
const errorMiddleware = require('./middlewares/errormiddleware');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'API de autenticacion, roles, aprendices y grupos funcionando',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/apprentices', apprenticesRoutes);
app.use('/api/grupos', gruposRoutes);

app.use(errorMiddleware);

module.exports = app;
