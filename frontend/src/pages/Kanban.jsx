import { useState, useEffect } from 'react';
import axios from 'axios';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { MoreHorizontal, Plus, Mail, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const statuses = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Converted', 'Lost'];

const Kanban = () => {
  const [columns, setColumns] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    try {
      const { data } = await axios.get('/api/leads?pageSize=100');
      const leadsByStatus = statuses.reduce((acc, status) => {
        acc[status] = data.leads.filter(lead => lead.status === status);
        return acc;
      }, {});
      setColumns(leadsByStatus);
    } catch (error) {
      toast.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const onDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    // Move in UI first (optimistic update)
    const sourceCol = Array.from(columns[source.droppableId]);
    const destCol = Array.from(columns[destination.droppableId]);
    const [movedLead] = sourceCol.splice(source.index, 1);
    
    if (source.droppableId === destination.droppableId) {
      sourceCol.splice(destination.index, 0, movedLead);
      setColumns({ ...columns, [source.droppableId]: sourceCol });
    } else {
      movedLead.status = destination.droppableId;
      destCol.splice(destination.index, 0, movedLead);
      setColumns({
        ...columns,
        [source.droppableId]: sourceCol,
        [destination.droppableId]: destCol,
      });

      // Update backend
      try {
        await axios.put(`/api/leads/${draggableId}`, { status: destination.droppableId });
        toast.success(`Status updated to ${destination.droppableId}`);
      } catch (error) {
        toast.error('Failed to update status');
        fetchLeads(); // Rollback
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="h-full flex flex-col space-y-6">
      <div>
        <h1 className="text-2xl font-bold dark:text-white">Kanban Board</h1>
        <p className="text-slate-500 dark:text-slate-400">Drag and drop leads to update their status.</p>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex space-x-4 min-w-max h-full">
            {statuses.map((status) => (
              <div key={status} className="w-80 flex flex-col bg-slate-100/50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-t-xl">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold dark:text-white">{status}</h3>
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs px-2 py-1 rounded-full">
                      {columns[status]?.length || 0}
                    </span>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                    <MoreHorizontal size={18} />
                  </button>
                </div>

                <Droppable droppableId={status}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`flex-1 p-3 space-y-3 overflow-y-auto min-h-[200px] transition-colors ${
                        snapshot.isDraggingOver ? 'bg-primary-50/30 dark:bg-primary-900/10' : ''
                      }`}
                    >
                      {columns[status]?.map((lead, index) => (
                        <Draggable key={lead._id} draggableId={lead._id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm transition-all ${
                                snapshot.isDragging ? 'shadow-xl rotate-2 scale-105' : 'hover:border-primary-400 dark:hover:border-primary-600'
                              }`}
                            >
                              <div className="flex flex-col space-y-2">
                                <span className="font-semibold text-sm dark:text-white">{lead.name}</span>
                                <div className="flex items-center text-xs text-slate-500">
                                  <Building2 size={12} className="mr-1" />
                                  <span>{lead.companyName || 'No Company'}</span>
                                </div>
                                <div className="flex items-center text-xs text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-2 mt-1">
                                  <Mail size={12} className="mr-1" />
                                  <span className="truncate">{lead.email}</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
};

export default Kanban;
