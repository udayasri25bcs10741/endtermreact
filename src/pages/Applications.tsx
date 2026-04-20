import { useState, useMemo } from 'react';
import { useApplications } from '../context/ApplicationContext';
import { Search, Filter, ArrowUpDown, ChevronRight, Bookmark } from 'lucide-react';
import JobCard from '../components/JobCard';
import EmptyState from '../components/EmptyState';
import { JobStatus } from '../types';
import { useDebounce } from '../hooks/useDebounce';
import { motion, AnimatePresence } from 'motion/react';

const Applications = () => {
  const { applications } = useApplications();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);
  
  const [activeTab, setActiveTab] = useState<'All' | JobStatus | 'Bookmarked'>('All');
  const [sortBy, setSortBy] = useState<'date' | 'salary' | 'company'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const tabs: (typeof activeTab)[] = ['All', 'Applied', 'Interview Scheduled', 'Offer Received', 'Rejected', 'Bookmarked'];

  const filteredApplications = useMemo(() => {
    let result = applications;

    // Filter by Tab
    if (activeTab === 'Bookmarked') {
      result = result.filter(app => app.bookmarked);
    } else if (activeTab !== 'All') {
      result = result.filter(app => app.status === activeTab);
    }

    // Search
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(app => 
        app.companyName.toLowerCase().includes(lowerSearch) || 
        app.role.toLowerCase().includes(lowerSearch)
      );
    }

    // Sort
    return [...result].sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.appliedDate).getTime() - new Date(b.appliedDate).getTime();
      } else if (sortBy === 'salary') {
        comparison = a.salary - b.salary;
      } else if (sortBy === 'company') {
        comparison = a.companyName.localeCompare(b.companyName);
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });
  }, [applications, activeTab, debouncedSearch, sortBy, sortOrder]);

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Pipeline</h1>
          <p className="text-white/60 font-bold uppercase tracking-widest text-[10px] mt-2">Managing your active deployments.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-white/5 border border-white/5 p-1 rounded-2xl flex items-center shadow-2xl">
            <button 
              onClick={() => {
                if (sortBy === 'date') setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                else { setSortBy('date'); setSortOrder('desc'); }
              }}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${sortBy === 'date' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-white/60 hover:text-white'}`}
            >
              Date {sortBy === 'date' && <ArrowUpDown className="w-3 h-3" />}
            </button>
            <button 
              onClick={() => {
                if (sortBy === 'salary') setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                else { setSortBy('salary'); setSortOrder('desc'); }
              }}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${sortBy === 'salary' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-white/60 hover:text-white'}`}
            >
              Salary {sortBy === 'salary' && <ArrowUpDown className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </header>

      {/* Tabs & Search Row */}
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8">
          <div className="flex-1 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2 min-w-max p-1.5 glass rounded-[1.5rem] border-white/5">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] transition-all whitespace-nowrap
                    ${activeTab === tab 
                      ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20' 
                      : 'text-white/60 hover:text-white hover:bg-white/10'}
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full lg:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search intel..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-[1.5rem] shadow-2xl text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all font-bold"
            />
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between px-2">
          <p className="text-[10px] text-white/60 uppercase tracking-[0.2em] font-black italic">
            Found <span className="text-white">{filteredApplications.length}</span> Active Targets
          </p>
          <div className="flex items-center gap-2 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">
            <Filter className="w-3 h-3" /> Filters Operational
          </div>
        </div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          {filteredApplications.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filteredApplications.map(app => (
                <JobCard key={app.id} application={app} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyState 
                title="No apps found" 
                description={debouncedSearch ? `No results for "${debouncedSearch}" in this category.` : "You haven't added any applications to this category yet."}
                actionLabel={!debouncedSearch ? "Add New App" : undefined}
                actionPath="/applications/new"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Applications;
