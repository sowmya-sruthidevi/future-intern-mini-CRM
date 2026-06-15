const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const Lead = require('../models/Lead');
const Activity = require('../models/Activity');
const { scoreLead } = require('../services/scoring.service');
const { sendAdminNewLead } = require('../services/email.service');

// Tighter rate-limit on the public form
const publicLimiter = rateLimit({ windowMs: 60 * 1000, max: 5 });

router.post('/',
  publicLimiter,
  body('name').isString().trim().isLength({ min: 1, max: 120 }),
  body('email').isEmail(),
  body('phone').optional().isString().isLength({ max: 40 }),
  body('company').optional().isString().isLength({ max: 160 }),
  body('message').optional().isString().isLength({ max: 4000 }),
  body('source').optional().isIn(Lead.SOURCES),
  validate,
  async (req, res, next) => {
    try {
      const lead = await Lead.create({
        name: req.body.name, email: req.body.email, phone: req.body.phone,
        company: req.body.company, message: req.body.message,
        source: req.body.source || 'Website', status: 'New'
      });
      const { score, priority } = await scoreLead({ lead });
      lead.score = score; lead.priority = priority; await lead.save();
      await Activity.create({ lead: lead._id, type: 'created', meta: { via: 'contact_form' } });
      sendAdminNewLead(lead).catch(e => console.error('[email]', e.message));
      res.status(201).json({ ok: true, message: 'Thanks! We will be in touch shortly.' });
    } catch (e) { next(e); }
  });

module.exports = router;
