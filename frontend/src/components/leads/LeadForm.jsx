import { useState, useEffect } from 'react';
import api from '../../lib/api';
import toast from 'react-hot-toast';

export default function LeadForm({ initial, onDone }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', source: 'Website', status: 'New', message: '', ...initial
  });
  const [opts, setOpts] = useState({ statuses: [], sources: [] });
  const [saving, setSaving] = useState(false);

  useEffect(() => { api.get('/leads/meta/options').then(r => setOpts(r.data)); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return toast.error('Name and email required');
    setSaving(true);
    try {
      if (initial?._id) await api.put(`/leads/${initial._id}`, form);
      else await api.post('/leads', form);
      toast.success('Saved');
      onDone?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally { setSaving(false); }
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <input className="input" placeholder="Name *" value={form.name} onChange={set('name')} />
      <input className="input" placeholder="Email *" type="email" value={form.email} onChange={set('email')} />
      <input className="input" placeholder="Phone" value={form.phone || ''} onChange={set('phone')} />
      <input className="input" placeholder="Company" value={form.company || ''} onChange={set('company')} />
      <select className="input" value={form.source} onChange={set('source')}>
        {opts.sources.map(s => <option key={s}>{s}</option>)}
      </select>
      <select className="input" value={form.status} onChange={set('status')}>
        {opts.statuses.map(s => <option key={s}>{s}</option>)}
      </select>
      <textarea className="input md:col-span-2" rows={3} placeholder="Message / notes"
        value={form.message || ''} onChange={set('message')} />
      <div className="md:col-span-2 flex justify-end">
        <button className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  );
}
