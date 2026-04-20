import { useApplications } from '../context/ApplicationContext';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area
} from 'recharts';
import { format, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';
import { PieChart as PieChartIcon, BarChart3, TrendingUp, Target } from 'lucide-react';
import { motion } from 'motion/react';

const Analytics = () => {
  const { applications } = useApplications();

  // 1. Status Breakdown
  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  const COLORS = {
    'Applied': '#6366f1',
    'Interview Scheduled': '#f59e0b',
    'Offer Received': '#10b981',
    'Rejected': '#f43f5e'
  };

  // 2. Timeline Data (last 6 months)
  const last6Months = eachMonthOfInterval({
    start: subMonths(new Date(), 5),
    end: new Date()
  });

  const timelineData = last6Months.map(month => {
    const monthStr = format(month, 'MMM');
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    
    const count = applications.filter(app => {
      const date = new Date(app.appliedDate);
      return date >= start && date <= end;
    }).length;

    return { name: monthStr, count };
  });

  // 3. Platform Distribution
  const platformCounts = applications.reduce((acc, app) => {
    acc[app.platform] = (acc[app.platform] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.entries(platformCounts)
    .map(([name, value]) => ({ name, value: value as number }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  const stats = [
    { label: 'Conversion Rate', value: applications.length > 0 ? ((applications.filter(a => a.status === 'Offer Received').length / applications.length) * 100).toFixed(1) + '%' : '0%', icon: TrendingUp },
    { label: 'Interview Rate', value: applications.length > 0 ? ((applications.filter(a => a.status === 'Interview Scheduled').length / applications.length) * 100).toFixed(1) + '%' : '0%', icon: Target },
    { label: 'Top Source', value: barData[0]?.name || 'N/A', icon: BarChart3 }
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-20">
      <header>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Analytics & Intelligence</h1>
        <p className="text-white/60 font-bold uppercase tracking-widest text-[10px] mt-2">Historical data analysis and pipeline projection.</p>
      </header>

      {/* Mini Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-3xl flex items-center gap-6 border-white/5 shadow-2xl"
          >
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400 border border-white/5">
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">{stat.label}</p>
              <h3 className="text-2xl font-black text-white">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Pipeline Chart */}
        <div className="glass p-10 rounded-[2.5rem] shadow-2xl border-white/5">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <PieChartIcon className="w-5 h-5 text-indigo-500" />
              Pipeline Vector
            </h2>
            <div className="px-3 py-1 bg-white/5 text-[9px] font-black text-white/40 rounded-full uppercase tracking-widest border border-white/5">
              Distribution
            </div>
          </div>
          <div className="h-[320px]">
            {applications.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={10}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || '#94a3b8'} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b0e14', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.5)' }}
                    itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/10 italic text-sm font-bold uppercase tracking-widest">Awaiting Data Points</div>
            )}
          </div>
        </div>

        {/* Timeline Chart */}
        <div className="glass p-10 rounded-[2.5rem] shadow-2xl border-white/5">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              Deployment Velocity
            </h2>
            <div className="px-3 py-1 bg-white/5 text-[9px] font-black text-white/40 rounded-full uppercase tracking-widest border border-white/5">
              Momentum
            </div>
          </div>
          <div className="h-[320px]">
             {applications.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: 'rgba(255,255,255,0.2)', textTransform: 'uppercase' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: 'rgba(255,255,255,0.2)' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b0e14', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.5)' }}
                  />
                  <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/10 italic text-sm font-bold uppercase tracking-widest">Awaiting Data Points</div>
            )}
          </div>
        </div>

        {/* Platforms Chart */}
        <div className="glass p-10 rounded-[2.5rem] shadow-2xl border-white/5 lg:col-span-2">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-indigo-500" />
              Primary Infiltration Channels
            </h2>
          </div>
          <div className="h-[320px]">
             {applications.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" axisLine={false} tickLine={false} hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} tick={{ fontSize: 11, fontWeight: 800, fill: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b0e14', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.5)' }}
                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  />
                  <Bar dataKey="value" fill="#6366f1" radius={[0, 12, 12, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/10 italic text-sm font-bold uppercase tracking-widest">Awaiting Data Points</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
