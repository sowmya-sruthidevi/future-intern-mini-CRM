import GlassCard from '../layout/GlassCard';
export default function StatCard({ label, value, hint, icon: Icon, delay = 0 }) {
  return (
    <GlassCard delay={delay}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-slate-400 text-sm">{label}</div>
          <div className="text-3xl font-bold mt-1">{value}</div>
          {hint && <div className="text-xs text-slate-400 mt-1">{hint}</div>}
        </div>
        {Icon && <div className="w-10 h-10 rounded-xl bg-primary-600/10 text-primary-600 grid place-items-center"><Icon /></div>}
      </div>
    </GlassCard>
  );
}
