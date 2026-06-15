export default function ActivityFeed({ activities }) {
  return (
    <ul className="space-y-2 max-h-80 overflow-y-auto">
      {activities.length === 0 && <li className="text-slate-400 text-sm">No activity</li>}
      {activities.map(a => (
        <li key={a._id} className="text-sm flex gap-3">
          <div className="w-2 h-2 mt-2 rounded-full bg-primary-600" />
          <div className="flex-1">
            <span className="font-medium">{a.actor?.name || 'System'}</span>{' '}
            <span className="text-primary-500">{a.type.replace(/_/g, ' ')}</span>
            {a.meta?.to && <span> → <b>{a.meta.to}</b></span>}
            <div className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
