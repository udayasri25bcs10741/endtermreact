import { motion } from 'motion/react';
import { useApplications } from '../context/ApplicationContext';
import StatsCard from '../components/StatsCard';
import { Briefcase, Calendar, CheckCircle2, XCircle, Plus, Bookmark, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import EmptyState from '../components/EmptyState';

const Dashboard = () => {
  const { applications } = useApplications();

  const stats = {
    total: applications.length,
    interviews: applications.filter(a => a.status === 'Interview Scheduled').length,
    offers: applications.filter(a => a.status === 'Offer Received').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
  };

  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
    .slice(0, 3);

  const bookmarkedApps = applications.filter(a => a.bookmarked).slice(0, 3);

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-10">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Overview</h1>
          <p className="text-white/60 font-bold uppercase tracking-widest text-[10px] mt-2">Welcome back! Here's your mission status.</p>
        </div>
        <Link 
          to="/applications/new"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-500/20 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Add Job Intel
        </Link>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="In the Pipe" 
          value={stats.total} 
          icon={Briefcase} 
          color="indigo"
          trend={{ value: '+12%', isPositive: true }}
        />
        <StatsCard 
          title="Interviews" 
          value={stats.interviews} 
          icon={Calendar} 
          color="amber"
          trend={{ value: '+2', isPositive: true }}
        />
        <StatsCard 
          title="Offer Ready" 
          value={stats.offers} 
          icon={CheckCircle2} 
          color="emerald"
        />
        <StatsCard 
          title="Archive" 
          value={stats.rejected} 
          icon={XCircle} 
          color="rose"
          trend={{ value: '5%', isPositive: false }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Recent Applications */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white tracking-tight">Latest Intel</h2>
            <Link to="/applications" className="text-indigo-400 text-sm font-bold hover:text-indigo-300">Browse All</Link>
          </div>

          {recentApplications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentApplications.map(app => (
                <JobCard key={app.id} application={app} />
              ))}
            </div>
          ) : (
            <EmptyState 
              title="No missions active" 
              description="Your dashboard is currently quiet. Launch your first application to start tracking."
              actionLabel="Launch Application"
              actionPath="/applications/new"
            />
          )}
        </div>

        {/* Bookmarked/Special list */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500" />
              Watchlist
            </h2>
          </div>
          
          <div className="glass rounded-[2rem] p-3 divide-y divide-white/5 shadow-2xl shadow-black/20">
            {bookmarkedApps.length > 0 ? (
              bookmarkedApps.map(app => (
                <Link 
                  key={app.id} 
                  to={`/applications`}
                  className="flex items-center gap-4 p-5 hover:bg-white/5 transition-all rounded-3xl group"
                >
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center font-black text-white/20 group-hover:bg-white/10 group-hover:text-white group-hover:shadow-lg group-hover:shadow-white/5 transition-all">
                    {app.companyName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-white group-hover:text-amber-400 transition-colors truncate">{app.role}</p>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest font-bold mt-0.5 truncate">{app.companyName}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all" />
                </Link>
              ))
            ) : (
              <div className="p-16 text-center">
                <Bookmark className="w-8 h-8 text-white/30 mx-auto mb-4" />
                <p className="text-xs text-white/40 font-bold uppercase tracking-[0.2em]">Zero Targets</p>
              </div>
            )}
            
            {bookmarkedApps.length > 0 && (
              <div className="p-5">
                <Link to="/applications" className="block w-full py-4 glass text-center rounded-2xl text-[10px] font-black text-white/60 uppercase tracking-widest hover:bg-white/20 hover:text-white transition-all">
                  Show Full Intel
                </Link>
              </div>
            )}
          </div>

          {/* Quick Tip Card */}
          <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
               <Briefcase className="w-24 h-24" />
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-xl border border-white/20">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-black mb-3 tracking-tight">Search Optimizer</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-6 font-medium">
              Updating your LinkedIn status to "Open to Work" increases recruiter outreach by up to 2x.
            </p>
            <button className="text-white text-xs font-black border-b-2 border-white/40 pb-1 hover:border-white transition-colors">OPERATIONAL GUIDE</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
