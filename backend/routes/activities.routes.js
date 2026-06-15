const router = require('express').Router();
const auth = require('../middleware/auth');
const Activity = require('../models/Activity');

router.use(auth);

router.get('/recent', async (_req, res, next) => {
  try {
    const items = await Activity.find().sort('-createdAt').limit(20)
      .populate('actor', 'name').populate('lead', 'name email');
    res.json({ items });
  } catch (e) { next(e); }
});

module.exports = router;
