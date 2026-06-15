import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiZap } from 'react-icons/fi';
import api from '../lib/api';
import GlassCard from '../components/layout/GlassCard';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge';
import NotesPanel from '../components/notes/NotesPanel';
import ReminderForm from '../components/notes/ReminderForm';
import ActivityFeed from '../components/notes/ActivityFeed';
import toast from 'react-hot-toast';

export default function LeadDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  async function load() { const r = await api.get(`/leads/${id}`); setData(r.data); }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [id]);

  async function rescore() {
    const r = await api.post(`/ai/score-lead/${id}`);
    toast.success(`Scored ${r.data.score} (${r.data.priority})`); load();
  }

  if (!data) return <div className="text-slate-400">Loading…</div>;
  const { lead, notes, reminders, activities } = data;

  return (
    <div className="space-y-4">
      <Link to="/leads" className="btn-ghost w-fit"><FiArrowLeft /> Back to leads</Link>
      <GlassCard>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{lead.name}</h1>
            <p className="text-slate-400 text-sm">{lead.email} · {lead.phone || '—'} · {lead.company || '—'}</p>
            <div className="flex gap-2 mt-2">
              <StatusBadge value={lead.status} />
              <PriorityBadge value={lead.priority} />
              <span className="badge bg-primary-100 text-primary-600">{lead.source}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-slate-400 text-xs">AI Score</div>
            <div className="text-3xl font-bold">{lead.score}</div>
            <button onClick={rescore} className="btn-ghost mt-1 text-primary-600"><FiZap /> Re-score</button>
          </div>
        </div>
        {lead.message && <div className="mt-4 p-3 bg-primary-50 dark:bg-slate-800 rounded-lg text-sm">{lead.message}</div>}
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold mb-3">Notes</h3>
          <NotesPanel leadId={id} notes={notes} onChange={load} />
        </GlassCard>
        <GlassCard>
          <h3 className="font-semibold mb-3">Activity</h3>
          <ActivityFeed activities={activities} />
        </GlassCard>
      </div>
      <GlassCard>
        <h3 className="font-semibold mb-3">Follow-up reminders</h3>
        <ReminderForm leadId={id} reminders={reminders} onChange={load} />
      </GlassCard>
    </div>
  );
}
