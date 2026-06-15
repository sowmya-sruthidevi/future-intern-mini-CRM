import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  CheckCircle2, 
  UserPlus, 
  Clock, 
  AlertCircle, 
  Trash2,
  Check,
  MoreVertical,
  Mail,
  ArrowUpRight
} from 'lucide-react';
import toast from 'react-hot-toast';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Lead Generated',
      message: 'A new lead from Website contact form has been added.',
      time: '5 minutes ago',
      type: 'new_lead',
      read: false
    },
    {
      id: 2,
      title: 'Lead Converted!',
      message: 'John Doe from Acme Inc. has been marked as Converted.',
      time: '2 hours ago',
      type: 'converted',
      read: false
    },
    {
      id: 3,
      title: 'Follow-up Reminder',
      message: 'Don\'t forget to call Sarah Smith regarding the proposal.',
      time: 'Yesterday',
      type: 'reminder',
      read: true
    },
    {
      id: 4,
      title: 'Status Updated',
      message: 'Lead "Michael Scott" status changed to "Proposal Sent".',
      time: '2 days ago',
      type: 'status_update',
      read: true
    }
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    toast.success('Marked as read');
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast.success('Notification deleted');
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast.success('All marked as read');
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success('All notifications cleared');
  };

  const getIcon = (type) => {
    switch (type) {
      case 'new_lead': return <UserPlus className="text-blue-500" size={20} />;
      case 'converted': return <CheckCircle2 className="text-emerald-500" size={20} />;
      case 'reminder': return <Clock className="text-amber-500" size={20} />;
      case 'status_update': return <ArrowUpRight className="text-indigo-500" size={20} />;
      default: return <Bell className="text-slate-400" size={20} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Notifications</h1>
          <p className="text-slate-500 dark:text-slate-400">Stay updated with your latest lead activities.</p>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={markAllRead}
            className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          >
            Mark all read
          </button>
          <span className="text-slate-300">|</span>
          <button 
            onClick={clearAll}
            className="text-sm font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300"
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {notifications.length > 0 ? (
            notifications.map((n) => (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`glass-card p-4 flex items-start space-x-4 border-l-4 transition-all ${
                  n.read ? 'border-transparent' : 'border-primary-500 bg-primary-50/10'
                }`}
              >
                <div className={`p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm`}>
                  {getIcon(n.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`font-semibold ${n.read ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-white'}`}>
                      {n.title}
                    </h3>
                    <span className="text-xs text-slate-400 font-medium">{n.time}</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {n.message}
                  </p>
                  
                  <div className="flex items-center space-x-4 mt-3">
                    {!n.read && (
                      <button 
                        onClick={() => markAsRead(n.id)}
                        className="text-xs font-bold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 flex items-center"
                      >
                        <Check size={14} className="mr-1" />
                        Mark as read
                      </button>
                    )}
                    <button 
                      onClick={() => deleteNotification(n.id)}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 flex items-center"
                    >
                      <Trash2 size={14} className="mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
                
                <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <MoreVertical size={18} />
                </button>
              </motion.div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="p-6 rounded-full bg-slate-100 dark:bg-slate-900 mb-4">
                <Bell size={40} className="text-slate-300" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">All caught up!</h3>
              <p className="text-slate-500 dark:text-slate-400">You have no new notifications.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Notifications;
