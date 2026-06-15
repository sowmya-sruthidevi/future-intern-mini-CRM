const router = require('express').Router();
const { param } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const Lead = require('../models/Lead');
const Note = require('../models/Note');
const Reminder = require('../models/Reminder');
const Activity = require('../models/Activity');
const { scoreLead } = require('../services/scoring.service');

router.use(auth);

router.post('/score-lead/:id', param('id').isMongoId(), validate, async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Not found' });
    const [noteCount, lastReminder] = await Promise.all([
      Note.countDocuments({ lead: lead._id }),
      Reminder.findOne({ lead: lead._id }).sort('-createdAt')
    ]);
    const { score, priority } = await scoreLead({
      lead, noteCount, lastReminderAt: lastReminder?.createdAt
    });
    lead.score = score; lead.priority = priority; await lead.save();
    await Activity.create({ lead: lead._id, actor: req.user._id, type: 'scored', meta: { score, priority } });
    res.json({ score, priority });
  } catch (e) { next(e); }
});

module.exports = router;
