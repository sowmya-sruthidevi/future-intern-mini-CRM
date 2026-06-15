const router = require('express').Router();
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const User = require('../models/User');

function sign(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
}

router.post('/login',
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 }),
  validate,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });
      const ok = await user.comparePassword(password);
      if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
      res.json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (e) { next(e); }
  });

router.get('/me', auth, (req, res) => res.json({ user: req.user }));

// Public signup endpoint
router.post('/register',
  body('email').isEmail(), body('password').isLength({ min: 6 }), body('name').isString().notEmpty(),
  validate,
  async (req, res, next) => {
    try {
      const { name, email, password } = req.body;
      const exists = await User.findOne({ email: email.toLowerCase() });
      if (exists) return res.status(409).json({ message: 'Email already in use' });
      const user = await User.create({ name, email, password, role: 'user' });
      res.status(201).json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (e) { next(e); }
  });

// Gated admin register — only existing admin can create more users
router.post('/register-admin', auth,
  body('email').isEmail(), body('password').isLength({ min: 8 }), body('name').isString().notEmpty(),
  validate,
  async (req, res, next) => {
    try {
      if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
      const { name, email, password, role } = req.body;
      const exists = await User.findOne({ email: email.toLowerCase() });
      if (exists) return res.status(409).json({ message: 'Email already in use' });
      const user = await User.create({ name, email, password, role: role || 'user' });
      res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (e) { next(e); }
  });

module.exports = router;
