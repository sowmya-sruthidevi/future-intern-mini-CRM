const asyncHandler = require('express-async-handler');
const Lead = require('../models/Lead');
const { calculateLeadScore } = require('../utils/leadScoring');

// @desc    Create a new lead
// @route   POST /api/leads
// @access  Public (for contact form) or Private
const createLead = asyncHandler(async (req, res) => {
  const { name, email, phone, companyName, leadSource, notes } = req.body;

  const lead = await Lead.create({
    name,
    email,
    phone,
    companyName,
    leadSource: leadSource || 'Website',
    notes,
  });

  if (lead) {
    res.status(201).json(lead);
  } else {
    res.status(400);
    throw new Error('Invalid lead data');
  }
});

// @desc    Get all leads
// @route   GET /api/leads
// @access  Private
const getLeads = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.pageSize) || 10;
  const page = Number(req.query.pageNumber) || 1;

  const keyword = req.query.keyword
    ? {
        $or: [
          { name: { $regex: req.query.keyword, $options: 'i' } },
          { email: { $regex: req.query.keyword, $options: 'i' } },
          { companyName: { $regex: req.query.keyword, $options: 'i' } },
        ],
      }
    : {};

  const status = req.query.status ? { status: req.query.status } : {};
  const source = req.query.source ? { leadSource: req.query.source } : {};

  const query = { ...keyword, ...status, ...source };

  const count = await Lead.countDocuments(query);
  const rawLeads = await Lead.find(query)
    .sort({ createdAt: -1 })
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  const leads = rawLeads.map(lead => {
    const leadObj = lead.toObject();
    leadObj.priority = calculateLeadScore(lead);
    leadObj.aiScore = calculateLeadScore(lead);
    return leadObj;
  });

  res.json({ leads, page, pages: Math.ceil(count / pageSize), total: count });
});

// @desc    Get lead by ID
// @route   GET /api/leads/:id
// @access  Private
const getLeadById = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (lead) {
    const leadObj = lead.toObject();
    leadObj.priority = calculateLeadScore(lead);
    leadObj.aiScore = calculateLeadScore(lead);
    res.json(leadObj);
  } else {
    res.status(404);
    throw new Error('Lead not found');
  }
});

// @desc    Update lead
// @route   PUT /api/leads/:id
// @access  Private
const updateLead = asyncHandler(async (req, res) => {
  const { name, email, phone, companyName, leadSource, status, priority, notes } = req.body;

  const lead = await Lead.findById(req.params.id);

  if (lead) {
    lead.name = name || lead.name;
    lead.email = email || lead.email;
    lead.phone = phone || lead.phone;
    lead.companyName = companyName || lead.companyName;
    lead.leadSource = leadSource || lead.leadSource;
    lead.status = status || lead.status;
    lead.priority = priority || lead.priority;
    lead.notes = notes || lead.notes;

    const updatedLead = await lead.save();
    res.json(updatedLead);
  } else {
    res.status(404);
    throw new Error('Lead not found');
  }
});

// @desc    Delete lead
// @route   DELETE /api/leads/:id
// @access  Private/Admin
const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (lead) {
    await lead.deleteOne();
    res.json({ message: 'Lead removed' });
  } else {
    res.status(404);
    throw new Error('Lead not found');
  }
});

// @desc    Get lead stats for dashboard
// @route   GET /api/leads/stats
// @access  Private
const getLeadStats = asyncHandler(async (req, res) => {
  const totalLeads = await Lead.countDocuments();
  const newLeads = await Lead.countDocuments({ status: 'New' });
  const contactedLeads = await Lead.countDocuments({ status: 'Contacted' });
  const convertedLeads = await Lead.countDocuments({ status: 'Converted' });
  
  const conversionRate = totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;

  // Stats by source
  const statsBySource = await Lead.aggregate([
    { $group: { _id: '$leadSource', count: { $sum: 1 } } }
  ]);

  // Stats by status
  const statsByStatus = await Lead.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);

  // Monthly growth (last 6 months)
  const monthlyGrowth = await Lead.aggregate([
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { '_id.year': -1, '_id.month': -1 } },
    { $limit: 6 }
  ]);

  res.json({
    totalLeads,
    newLeads,
    contactedLeads,
    convertedLeads,
    conversionRate: conversionRate.toFixed(2),
    statsBySource,
    statsByStatus,
    monthlyGrowth
  });
});

module.exports = {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  getLeadStats,
};
