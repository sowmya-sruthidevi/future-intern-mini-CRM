const router = require('express').Router();
const { body, param } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const Note = require('../models/Note');
const Activity = require('../models/Activity');

router.use(auth);

router.post('/',
  body('lead').isMongoId(), body('body').isString().trim().notEmpty(),
  validate,
  async (req, res, next) => {
    try {
      const note = await Note.create({ lead: req.body.lead, body: req.body.body, author: req.user._id });
      await Activity.create({ lead: note.lead, actor: req.user._id, type: 'note_added' });
      res.status(201).json({ note });
    } catch (e) { next(e); }
  });

router.delete('/:id', param('id').isMongoId(), validate, async (req, res, next) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ message: 'Not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

module.exports = router;
