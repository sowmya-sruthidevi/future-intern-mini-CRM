import { useState } from 'react';
import api from '../../lib/api';
import toast from 'react-hot-toast';

export default function NotesPanel({ leadId, notes, onChange }) {
  const [body, setBody] = useState('');
  async function add(e) {
    e.preventDefault();
    if (!body.trim()) return;
    await api.post('/notes', { lead: leadId, body });
    setBody(''); toast.success('Note added'); onChange?.();
  }
  async function remove(id) {
    if (!confirm('Delete note?')) return;
    await api.delete(`/notes/${id}`); onChange?.();
  }
  return (
    <div>
      <form onSubmit={add} className="flex gap-2 mb-3">
        <input className="input" placeholder="Add internal note…" value={body} onChange={e => setBody(e.target.value)} />
        <button className="btn-primary">Add</button>
      </form>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {notes.length === 0 && <div className="text-slate-400 text-sm">No notes yet</div>}
        {notes.map(n => (
          <div key={n._id} className="p-3 rounded-lg bg-primary-50 dark:bg-slate-800">
            <div className="text-sm">{n.body}</div>
            <div className="flex justify-between mt-1 text-xs text-slate-400">
              <span>{n.author?.name || 'Unknown'} · {new Date(n.createdAt).toLocaleString()}</span>
              <button onClick={() => remove(n._id)} className="text-rose-500 hover:underline">delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
