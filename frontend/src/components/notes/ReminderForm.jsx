import { useState } from 'react';
import api from '../../lib/api';
import toast from 'react-hot-toast';

export default function ReminderForm({ leadId, reminders, onChange }) {
  const [title, setTitle] = useState('');
  const [dueAt, setDueAt] = useState('');
  async function add(e) {
    e.preventDefault();
    if (!title || !dueAt) return;
    await api.post('/reminders', { lead: leadId, title, dueAt: new Date(dueAt).toISOString() });
    setTitle(''); setDueAt(''); toast.success('Reminder set'); onChange?.();
  }
  async function done(id) { await api.patch(`/reminders/${id}/done`); onChange?.(); }
  async function remove(id) { await api.delete(`/reminders/${id}`); onChange?.(); }
  return (
    <div>
      <form onSubmit={add} className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
        <input className="input md:col-span-2" placeholder="Follow up…" value={title} onChange={e => setTitle(e.target.value)} />
        <input className="input" type="datetime-local" value={dueAt} onChange={e => setDueAt(e.target.value)} />
        <button className="btn-primary md:col-span-3">Add reminder</button>
      </form>
      <div className="space-y-2">
        {reminders.length === 0 && <div className="text-slate-400 text-sm">No reminders</div>}
        {reminders.map(r => (
          <div key={r._id} className={`p-3 rounded-lg flex items-center justify-between ${r.done ? 'opacity-60' : ''} bg-primary-50 dark:bg-slate-800`}>
            <div>
              <div className="font-medium text-sm">{r.title}</div>
              <div className="text-xs text-slate-400">Due {new Date(r.dueAt).toLocaleString()}</div>
            </div>
            <div className="flex gap-2">
              {!r.done && <button onClick={() => done(r._id)} className="btn-ghost text-emerald-600 text-xs">Done</button>}
              <button onClick={() => remove(r._id)} className="btn-ghost text-rose-500 text-xs">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
