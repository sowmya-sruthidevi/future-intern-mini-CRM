import { useDroppable } from '@dnd-kit/core';
export default function KanbanColumn({ id, title, count, children }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef} className={`glass p-3 min-h-[200px] transition ${isOver ? 'ring-2 ring-primary-600' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold text-sm">{title}</div>
        <span className="badge bg-primary-100 text-primary-600">{count}</span>
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}
