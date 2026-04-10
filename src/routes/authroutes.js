const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authmiddleware');
const { me, login } = require('../controller/authcontroller');

router.post('/login', login);
router.get('/me', authMiddleware, me);

module.exports = router;