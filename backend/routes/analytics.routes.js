const router = require('express').Router();
const auth = require('../middleware/auth');
const Lead = require('../models/Lead');

router.use(auth);

router.get('/overview', async (_req, res, next) => {
  try {
    const [total, byStatus, bySource, monthly] = await Promise.all([
      Lead.countDocuments(),
      Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Lead.aggregate([{ $group: { _id: '$source', count: { $sum: 1 } } }]),
      Lead.aggregate([
        { $group: {
            _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } },
            count: { $sum: 1 }
        } },
        { $sort: { '_id.y': 1, '_id.m': 1 } },
        { $limit: 12 }
      ])
    ]);
    const get = (arr, k) => arr.find(x => x._id === k)?.count || 0;
    const converted = get(byStatus, 'Converted');
    const stats = {
      total,
      new: get(byStatus, 'New'),
      contacted: get(byStatus, 'Contacted'),
      qualified: get(byStatus, 'Qualified'),
      proposalSent: get(byStatus, 'Proposal Sent'),
      converted,
      lost: get(byStatus, 'Lost'),
      conversionRate: total ? Math.round((converted / total) * 1000) / 10 : 0
    };
    res.json({
      stats,
      byStatus: byStatus.map(x => ({ name: x._id, value: x.count })),
      bySource: bySource.map(x => ({ name: x._id, value: x.count })),
      monthly: monthly.map(x => ({
        name: `${x._id.y}-${String(x._id.m).padStart(2, '0')}`, value: x.count
      }))
    });
  } catch (e) { next(e); }
});

module.exports = router;
