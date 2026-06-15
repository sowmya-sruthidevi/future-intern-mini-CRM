const router = require('express').Router();
const { body, param, query } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const Lead = require('../models/Lead');
const Activity = require('../models/Activity');
const Note = require('../models/Note');
const Reminder = require('../models/Reminder');
const { scoreLead } = require('../services/scoring.service');
const { leadsToCsv } = require('../utils/csv');

router.use(auth);

// LIST: search, filter, sort, paginate
router.get('/', async (req, res, next) => {
  try {
    const { q = '', status, source, priority, sort = '-createdAt', page = 1, limit = 20 } = req.query;
    const where = {};
    if (status) where.status = status;
    if (source) where.source = source;
    if (priority) where.priority = priority;
    if (q) where.$or = [
      { name: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } },
      { company: { $regex: q, $options: 'i' } }
    ];
    const p = Math.max(1, Number(page));
    const l = Math.min(100, Math.max(1, Number(limit)));
    const [items, total] = await Promise.all([
      Lead.find(where).sort(sort).skip((p - 1) * l).limit(l),
      Lead.countDocuments(where)
    ]);
    res.json({ items, total, page: p, limit: l, pages: Math.ceil(total / l) });
  } catch (e) { next(e); }
});

// EXPORT
router.get('/export.csv', async (_req, res, next) => {
  try {
    const leads = await Lead.find().sort('-createdAt').lean();
    const csv = leadsToCsv(leads);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="leads.csv"');
    res.send(csv);
  } catch (e) { next(e); }
});

// META
router.get('/meta/options', (_req, res) => {
  res.json({ statuses: Lead.STATUSES, sources: Lead.SOURCES, priorities: Lead.PRIORITIES });
});

// GET ONE (with notes/reminders/activities)
router.get('/:id', param('id').isMongoId(), validate, async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Not found' });
    const [notes, reminders, activities] = await Promise.all([
      Note.find({ lead: lead._id }).sort('-createdAt').populate('author', 'name email'),
      Reminder.find({ lead: lead._id }).sort('dueAt').populate('author', 'name'),
      Activity.find({ lead: lead._id }).sort('-createdAt').limit(50).populate('actor', 'name')
    ]);
    res.json({ lead, notes, reminders, activities });
  } catch (e) { next(e); }
});

// CREATE
router.post('/',
  body('name').isString().trim().notEmpty(),
  body('email').isEmail(),
  validate,
  async (req, res, next) => {
    try {
      const lead = await Lead.create({ ...req.body, owner: req.user._id });
      const { score, priority } = await scoreLead({ lead, noteCount: 0 });
      lead.score = score; lead.priority = priority;
      await lead.save();
      await Activity.create({ lead: lead._id, actor: req.user._id, type: 'created' });
      res.status(201).json({ lead });
    } catch (e) { next(e); }
  });

// UPDATE
router.put('/:id', param('id').isMongoId(), validate, async (req, res, next) => {
  try {
    const before = await Lead.findById(req.params.id);
    if (!before) return res.status(404).json({ message: 'Not found' });
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (req.body.status && req.body.status !== before.status) {
      await Activity.create({
        lead: lead._id, actor: req.user._id, type: 'status_changed',
        meta: { from: before.status, to: lead.status }
      });
      if (['Contacted', 'Qualified', 'Proposal Sent'].includes(lead.status)) {
        lead.lastContactedAt = new Date(); await lead.save();
      }
    }
    res.json({ lead });
  } catch (e) { next(e); }
});

// PATCH status (kanban)
router.patch('/:id/status',
  param('id').isMongoId(),
  body('status').isIn(Lead.STATUSES),
  validate,
  async (req, res, next) => {
    try {
      const before = await Lead.findById(req.params.id);
      if (!before) return res.status(404).json({ message: 'Not found' });
      before.status = req.body.status;
      if (['Contacted', 'Qualified', 'Proposal Sent'].includes(before.status)) {
        before.lastContactedAt = new Date();
      }
      await before.save();
      await Activity.create({
        lead: before._id, actor: req.user._id, type: 'status_changed',
        meta: { to: req.body.status }
      });
      res.json({ lead: before });
    } catch (e) { next(e); }
  });

// DELETE
router.delete('/:id', param('id').isMongoId(), validate, async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Not found' });
    await Promise.all([
      Note.deleteMany({ lead: lead._id }),
      Reminder.deleteMany({ lead: lead._id }),
      Activity.deleteMany({ lead: lead._id })
    ]);
    res.json({ ok: true });
  } catch (e) { next(e); }
});

module.exports = router;
