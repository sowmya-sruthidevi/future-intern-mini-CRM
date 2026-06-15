import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, 
  UserCheck, 
  UserPlus, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, trend, trendValue, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-6 flex flex-col"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
        {icon}
      </div>
      <div className={`flex items-center text-sm ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
        {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        <span className="ml-1 font-medium">{trendValue}%</span>
      </div>
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold dark:text-white mt-1">{value}</p>
  </motion.div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('/api/leads/stats');
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-full">Loading...</div>;

  const COLORS = ['#0ea5e9', '#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

  const sourceData = stats?.statsBySource.map(item => ({
    name: item._id,
    value: item.count
  })) || [];

  const statusData = stats?.statsByStatus.map(item => ({
    name: item._id,
    value: item.count
  })) || [];

  const growthData = stats?.monthlyGrowth.map(item => ({
    name: `${item._id.month}/${item._id.year}`,
    leads: item.count
  })).reverse() || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold dark:text-white">Dashboard Overview</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome back! Here's what's happening with your leads.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Leads" 
          value={stats?.totalLeads || 0} 
          icon={<Users className="text-blue-500" />} 
          trend="up" 
          trendValue="12" 
          color="bg-blue-500" 
        />
        <StatCard 
          title="New Leads" 
          value={stats?.newLeads || 0} 
          icon={<UserPlus className="text-indigo-500" />} 
          trend="up" 
          trendValue="8" 
          color="bg-indigo-500" 
        />
        <StatCard 
          title="Converted" 
          value={stats?.convertedLeads || 0} 
          icon={<UserCheck className="text-emerald-500" />} 
          trend="up" 
          trendValue="5" 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Conversion Rate" 
          value={`${stats?.conversionRate || 0}%`} 
          icon={<TrendingUp className="text-amber-500" />} 
          trend="down" 
          trendValue="2" 
          color="bg-amber-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6 dark:text-white">Lead Growth</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="leads" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorLeads)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6 dark:text-white">Leads by Source</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {sourceData.map((item, index) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-sm text-slate-600 dark:text-slate-400">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities Section */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold dark:text-white">Recent Activities</h3>
          <button className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 flex items-center">
            View All <ChevronRight size={16} />
          </button>
        </div>
        <div className="space-y-4">
          {[
            { id: 1, type: 'lead', title: 'New lead generated', desc: 'Sarah Johnson from Website', time: '10m ago', icon: <UserPlus className="text-blue-500" size={18} /> },
            { id: 2, type: 'status', title: 'Status updated', desc: 'Michael Scott moved to Qualified', time: '1h ago', icon: <ArrowUpRight className="text-indigo-500" size={18} /> },
            { id: 3, type: 'converted', title: 'Lead converted', desc: 'Jim Halpert from Dunder Mifflin', time: '3h ago', icon: <UserCheck className="text-emerald-500" size={18} /> },
            { id: 4, type: 'reminder', title: 'Follow-up reminder', desc: 'Call Dwight Schrute at 2:00 PM', time: '5h ago', icon: <Clock className="text-amber-500" size={18} /> },
          ].map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm">
                {activity.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold dark:text-white">{activity.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{activity.desc}</p>
              </div>
              <span className="text-xs text-slate-400 font-medium">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
