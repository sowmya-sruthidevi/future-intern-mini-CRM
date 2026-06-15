import { useDraggable } from '@dnd-kit/core';
import { Link } from 'react-router-dom';
import { PriorityBadge } from '../ui/Badge';

export default function LeadCard({ lead }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: lead._id });
  const style = transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : undefined;
  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}
      className={`p-3 rounded-xl bg-white dark:bg-slate-800 border border-primary-200 dark:border-slate-700 cursor-grab active:cursor-grabbing ${isDragging ? 'opacity-50' : ''}`}>
      <Link to={`/leads/${lead._id}`} className="font-medium hover:text-primary-600">{lead.name}</Link>
      <div className="text-xs text-slate-400 truncate">{lead.email}</div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-slate-400">{lead.source}</span>
        <PriorityBadge value={lead.priority} />
      </div>
    </div>
  );
}
