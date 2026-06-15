import { Link } from 'react-router-dom';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { StatusBadge, PriorityBadge } from '../ui/Badge';

export default function LeadTable({ items, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400 border-b border-primary-100 dark:border-slate-700">
            <th className="py-2 pr-4">Name</th>
            <th className="py-2 pr-4">Email</th>
            <th className="py-2 pr-4">Company</th>
            <th className="py-2 pr-4">Source</th>
            <th className="py-2 pr-4">Status</th>
            <th className="py-2 pr-4">Priority</th>
            <th className="py-2 pr-4">Score</th>
            <th className="py-2 pr-4"></th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr><td colSpan={8} className="py-10 text-center text-slate-400">No leads</td></tr>
          )}
          {items.map(l => (
            <tr key={l._id} className="border-b border-primary-100/60 dark:border-slate-800 hover:bg-primary-50/60 dark:hover:bg-slate-800/40">
              <td className="py-3 pr-4 font-medium">
                <Link to={`/leads/${l._id}`} className="text-primary-600 hover:underline">{l.name}</Link>
              </td>
              <td className="py-3 pr-4">{l.email}</td>
              <td className="py-3 pr-4">{l.company || '-'}</td>
              <td className="py-3 pr-4">{l.source}</td>
              <td className="py-3 pr-4"><StatusBadge value={l.status} /></td>
              <td className="py-3 pr-4"><PriorityBadge value={l.priority} /></td>
              <td className="py-3 pr-4 font-mono">{l.score}</td>
              <td className="py-3 pr-4">
                <div className="flex gap-2 justify-end">
                  <button className="btn-ghost p-1" onClick={() => onEdit(l)}><FiEdit2 /></button>
                  <button className="btn-ghost p-1 text-rose-600" onClick={() => onDelete(l)}><FiTrash2 /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
