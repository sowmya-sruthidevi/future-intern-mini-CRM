function escape(v) {
  if (v === null || v === undefined) return '';
  const s = String(v).replace(/"/g, '""');
  return /[",\n]/.test(s) ? `"${s}"` : s;
}
exports.leadsToCsv = function (leads) {
  const headers = ['name','email','phone','company','source','status','priority','score','createdAt'];
  const rows = leads.map(l => headers.map(h => escape(l[h])).join(','));
  return [headers.join(','), ...rows].join('\n');
};
