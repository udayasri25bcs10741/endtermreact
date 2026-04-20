import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'indigo' | 'emerald' | 'amber' | 'rose' | 'blue';
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color, trend }) => {
  const colorClasses = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
    blue: 'bg-blue-50 text-blue-600',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6 rounded-3xl shadow-2xl shadow-black/20 hover:shadow-indigo-500/5 transition-all group"
    >
      <div className="flex items-center justify-between mb-6">
        <div className={`p-4 rounded-2xl ${colorClasses[color]} bg-opacity-20 flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest ${trend.isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
            {trend.value}
          </span>
        )}
      </div>
      <div>
        <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1.5">{title}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-extrabold text-white tracking-tight">{value}</h3>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-wide">MTD</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
