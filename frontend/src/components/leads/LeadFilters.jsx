import { FiSearch } from 'react-icons/fi';

export default function LeadFilters({ value, onChange, options }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value, page: 1 });
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
      <div className="md:col-span-2 relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input className="input pl-9" placeholder="Search name, email, company…" value={value.q} onChange={set('q')} />
      </div>
      <select className="input" value={value.status} onChange={set('status')}>
        <option value="">All statuses</option>
        {options.statuses?.map(s => <option key={s}>{s}</option>)}
      </select>
      <select className="input" value={value.source} onChange={set('source')}>
        <option value="">All sources</option>
        {options.sources?.map(s => <option key={s}>{s}</option>)}
      </select>
      <select className="input" value={value.sort} onChange={set('sort')}>
        <option value="-createdAt">Newest</option>
        <option value="createdAt">Oldest</option>
        <option value="-score">Score ↓</option>
        <option value="name">Name A→Z</option>
      </select>
    </div>
  );
}
