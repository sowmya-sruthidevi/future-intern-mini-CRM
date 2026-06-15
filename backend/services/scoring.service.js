// Rule-based AI-style lead scoring. Outputs { score: 0-100, priority: 'Low'|'Medium'|'High' }.
// Plug in OpenAI by setting OPENAI_API_KEY and uncommenting the fetch block below.

const SOURCE_WEIGHT = {
  Referral: 35, 'Email Campaign': 25, LinkedIn: 25, Website: 20, Instagram: 15, Other: 10
};

async function scoreLead({ lead, noteCount = 0, lastReminderAt = null }) {
  let score = 0;
  score += SOURCE_WEIGHT[lead.source] ?? 15;
  if (lead.company) score += 10;
  if (lead.phone) score += 10;
  score += Math.min(noteCount * 5, 25);
  if (lead.lastContactedAt) {
    const days = (Date.now() - new Date(lead.lastContactedAt).getTime()) / 86400000;
    if (days < 3) score += 15;
    else if (days < 14) score += 8;
  }
  if (lastReminderAt) score += 5;
  score = Math.max(0, Math.min(100, Math.round(score)));
  const priority = score >= 70 ? 'High' : score >= 40 ? 'Medium' : 'Low';
  return { score, priority };

  /* Optional OpenAI plug-in:
  if (process.env.OPENAI_API_KEY) {
    const r = await fetch('https://api.openai.com/v1/chat/completions', { ... });
    // parse and return { score, priority }
  }
  */
}

module.exports = { scoreLead };
