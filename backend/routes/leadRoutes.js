const express = require('express');
const router = express.Router();
const {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  getLeadStats,
} = require('../controllers/leadController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getLeads)
  .post(createLead); // Public for contact form

router.get('/stats', protect, getLeadStats);

router.route('/:id')
  .get(protect, getLeadById)
  .put(protect, updateLead)
  .delete(protect, admin, deleteLead);

module.exports = router;
