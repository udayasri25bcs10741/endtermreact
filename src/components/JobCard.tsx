import React, { useState } from 'react';
import { JobApplication } from '../types';
import { Bookmark, MapPin, DollarSign, Calendar, ExternalLink, MoreVertical, Trash2, Edit2 } from 'lucide-react';
import { formatDate, formatCurrency, getLogoUrl } from '../utils/helpers';
import { useApplications } from '../context/ApplicationContext';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

interface JobCardProps {
  application: JobApplication;
}

const JobCard: React.FC<JobCardProps> = ({ application }) => {
  const { deleteApplication, toggleBookmark } = useApplications();
  const [showOptions, setShowOptions] = useState(false);
  const navigate = useNavigate();

  const statusColors = {
    'Applied': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/20',
    'Interview Scheduled': 'bg-amber-500/20 text-amber-400 border-amber-500/20',
    'Offer Received': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20',
    'Rejected': 'bg-rose-500/20 text-rose-400 border-rose-500/20',
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass rounded-3xl p-6 hover:bg-white/5 transition-all group relative border-white/5 hover:border-white/10"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center overflow-hidden p-2 group-hover:scale-105 transition-transform duration-500">
            <img 
              src={application.companyLogo || getLogoUrl(application.companyName)} 
              alt={application.companyName}
              className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${application.companyName}&background=random&color=fff`;
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-lg group-hover:text-indigo-400 transition-colors truncate">
              {application.role}
            </h3>
            <p className="text-xs text-white/60 font-bold uppercase tracking-wider mt-0.5">{application.companyName}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={() => toggleBookmark(application.id)}
            className={`p-2.5 rounded-xl transition-all ${application.bookmarked ? 'text-amber-400 bg-amber-400/10 shadow-lg shadow-amber-400/20' : 'text-white/40 hover:text-white/60 hover:bg-white/10'}`}
          >
            <Bookmark className={`w-4 h-4 ${application.bookmarked ? 'fill-current' : ''}`} />
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowOptions(!showOptions)}
              className="p-2.5 text-white/40 hover:text-white/60 hover:bg-white/10 rounded-xl transition-all"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            
            {showOptions && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowOptions(false)}
                />
                <div className="absolute right-0 mt-2 w-40 glass rounded-2xl shadow-2xl border-white/10 p-1 z-20 backdrop-blur-3xl overflow-hidden">
                  <button 
                    onClick={() => navigate(`/applications/${application.id}`)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                  >
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                  <button 
                    onClick={() => deleteApplication(application.id)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-rose-400 hover:bg-rose-400/10 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <span className={`px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest border border-white/5 ${statusColors[application.status]}`}>
          {application.status}
        </span>
        <span className="px-4 py-1.5 glass text-white/50 rounded-full text-[10px] font-extrabold uppercase tracking-widest border-white/5 flex items-center gap-1.5">
          <MapPin className="w-3 h-3" /> {application.locationType}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 py-5 border-y border-white/10">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold">Salary Range</p>
          <div className="flex items-center gap-1.5">
             <DollarSign className="w-4 h-4 text-indigo-400" />
             <p className="text-sm font-bold text-white">{formatCurrency(application.salary)}</p>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold">Date Applied</p>
          <div className="flex items-center gap-1.5">
             <Calendar className="w-4 h-4 text-white/60" />
             <p className="text-sm font-bold text-white">{formatDate(application.appliedDate)}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">via {application.platform}</p>
        <button className="text-indigo-400 text-xs font-black flex items-center gap-1 hover:gap-2 transition-all hover:text-indigo-300 uppercase tracking-widest">
          Open Case <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;
