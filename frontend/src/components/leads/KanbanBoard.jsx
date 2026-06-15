import { DndContext, PointerSensor, useSensor, useSensors, closestCorners } from '@dnd-kit/core';
import KanbanColumn from './KanbanColumn';
import LeadCard from './LeadCard';

export default function KanbanBoard({ statuses, leads, onMove }) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));
  const byStatus = Object.fromEntries(statuses.map(s => [s, leads.filter(l => l.status === s)]));

  function onDragEnd({ active, over }) {
    if (!over) return;
    const newStatus = over.id;
    const lead = leads.find(l => l._id === active.id);
    if (lead && lead.status !== newStatus) onMove(lead._id, newStatus);
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={onDragEnd}>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {statuses.map(s => (
          <KanbanColumn key={s} id={s} title={s} count={byStatus[s].length}>
            {byStatus[s].map(l => <LeadCard key={l._id} lead={l} />)}
          </KanbanColumn>
        ))}
      </div>
    </DndContext>
  );
}
