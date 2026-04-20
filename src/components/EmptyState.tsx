import React from 'react';
import { Inbox, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionPath?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, description, actionLabel, actionPath }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center glass rounded-[3rem] border-white/5">
      <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mb-8 border border-white/5 shadow-2xl">
        <Inbox className="w-10 h-10 text-white/10" />
      </div>
      <h3 className="text-2xl font-black text-white mb-3 tracking-tight uppercase">{title}</h3>
      <p className="text-white/60 max-w-sm mb-10 font-bold uppercase tracking-widest text-[10px] leading-relaxed">{description}</p>
      {actionLabel && actionPath && (
        <Link 
          to={actionPath}
          className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-500/20 active:scale-95"
        >
          <PlusCircle className="w-5 h-5" />
          {actionLabel}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
