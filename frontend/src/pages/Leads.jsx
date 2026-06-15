import { useEffect, useState } from 'react';
import { FiPlus, FiDownload } from 'react-icons/fi';
import api from '../lib/api';
import GlassCard from '../components/layout/GlassCard';
import LeadFilters from '../components/leads/LeadFilters';
import LeadTable from '../components/leads/LeadTable';
import LeadForm from '../components/leads/LeadForm';
import Modal from '../components/ui/Modal';
import toast from 'react-hot-toast';

export default function Leads() {
  const [opts, setOpts] = useState({ statuses: [], sources: [] });
  const [filters, setFilters] = useState({ q: '', status: '', source: '', sort: '-createdAt', page: 1, limit: 20 });
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => { api.get('/leads/meta/options').then(r => setOpts(r.data)); }, []);
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [filters]);

  async function load() {
    const { data } = await api.get('/leads', { params: filters });
    setData(data);
  }

  function onEdit(lead) { setEditing(lead); setOpen(true); }
  async function onDelete(lead) {
    if (!confirm(`Delete ${lead.name}?`)) return;
    await api.delete(`/leads/${lead._id}`); toast.success('Deleted'); load();
  }
  function exportCsv() {
    const token = localStorage.getItem('token');
    fetch(`${api.defaults.baseURL}/leads/export.csv`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.blob()).then(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'leads.csv'; a.click(); URL.revokeObjectURL(url);
      });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Leads</h1>
          <p className="text-slate-400 text-sm">{data.total} total</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCsv} className="btn-ghost"><FiDownload /> Export CSV</button>
          <button onClick={() => { setEditing(null); setOpen(true); }} className="btn-primary"><FiPlus /> New Lead</button>
        </div>
      </div>
      <GlassCard>
        <LeadFilters value={filters} onChange={setFilters} options={opts} />
      </GlassCard>
      <GlassCard>
        <LeadTable items={data.items} onEdit={onEdit} onDelete={onDelete} />
        <div className="flex items-center justify-between mt-4 text-sm">
          <div className="text-slate-400">Page {filters.page} of {data.pages || 1}</div>
          <div className="flex gap-2">
            <button className="btn-ghost" disabled={filters.page <= 1}
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}>Prev</button>
            <button className="btn-ghost" disabled={filters.page >= data.pages}
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}>Next</button>
          </div>
        </div>
      </GlassCard>
      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Lead' : 'New Lead'} maxWidth="max-w-2xl">
        <LeadForm initial={editing} onDone={() => { setOpen(false); load(); }} />
      </Modal>
    </div>
  );
}
