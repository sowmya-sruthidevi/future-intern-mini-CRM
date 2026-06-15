const STATUS_COLOR = {
  New: 'bg-primary-100 text-primary-700',
  Contacted: 'bg-primary-100 text-primary-700',
  Qualified: 'bg-primary-200 text-primary-800',
  'Proposal Sent': 'bg-primary-200 text-primary-800',
  Converted: 'bg-primary-300 text-primary-900',
  Lost: 'bg-slate-100 text-slate-600'
};
const PRIORITY_COLOR = {
  High: 'bg-primary-300 text-primary-900',
  Medium: 'bg-primary-200 text-primary-800',
  Low: 'bg-primary-100 text-primary-700'
};
export function StatusBadge({ value }) {
  return <span className={`badge ${STATUS_COLOR[value] || 'bg-slate-100 text-slate-600'}`}>{value}</span>;
}
export function PriorityBadge({ value }) {
  return <span className={`badge ${PRIORITY_COLOR[value] || 'bg-slate-100'}`}>{value}</span>;
}
