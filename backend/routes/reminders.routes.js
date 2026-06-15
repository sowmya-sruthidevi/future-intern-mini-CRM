const router = require('express').Router();
const { body, param } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const Reminder = require('../models/Reminder');
const Activity = require('../models/Activity');

router.use(auth);

router.get('/upcoming', async (_req, res, next) => {
  try {
    const items = await Reminder.find({ done: false, dueAt: { $gte: new Date() } })
      .sort('dueAt').limit(20).populate('lead', 'name email');
    res.json({ items });
  } catch (e) { next(e); }
});

router.post('/',
  body('lead').isMongoId(), body('title').isString().notEmpty(), body('dueAt').isISO8601(),
  validate,
  async (req, res, next) => {
    try {
      const r = await Reminder.create({ ...req.body, author: req.user._id });
      await Activity.create({ lead: r.lead, actor: req.user._id, type: 'reminder_set', meta: { dueAt: r.dueAt } });
      res.status(201).json({ reminder: r });
    } catch (e) { next(e); }
  });

router.patch('/:id/done', param('id').isMongoId(), validate, async (req, res, next) => {
  try {
    const r = await Reminder.findByIdAndUpdate(req.params.id, { done: true }, { new: true });
    res.json({ reminder: r });
  } catch (e) { next(e); }
});

router.delete('/:id', param('id').isMongoId(), validate, async (req, res, next) => {
  try { await Reminder.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch (e) { next(e); }
});

module.exports = router;
