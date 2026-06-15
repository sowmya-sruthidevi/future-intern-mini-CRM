const calculateLeadScore = (lead) => {
  let score = 0;

  // Source scoring
  const sourceScores = {
    'Website': 20,
    'LinkedIn': 30,
    'Referral': 40,
    'Email Campaign': 25,
    'Instagram': 15,
    'Other': 10
  };
  score += sourceScores[lead.leadSource] || 0;

  // Engagement scoring (based on status)
  const statusScores = {
    'New': 10,
    'Contacted': 30,
    'Qualified': 50,
    'Proposal Sent': 70,
    'Converted': 100,
    'Lost': 0
  };
  score += statusScores[lead.status] || 0;

  // Priority scoring
  if (lead.priority === 'High') score += 30;
  if (lead.priority === 'Medium') score += 15;

  // Result
  if (score >= 80) return 'High';
  if (score >= 40) return 'Medium';
  return 'Low';
};

module.exports = { calculateLeadScore };
