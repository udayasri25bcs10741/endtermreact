import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useApplications } from '../context/ApplicationContext';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Briefcase, Building2, MapPin, DollarSign, Calendar, Globe, StickyNote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { JobStatus, LocationType } from '../types';
import { motion } from 'motion/react';

const schema = yup.object().shape({
  companyName: yup.string().required('Company name is required'),
  role: yup.string().required('Job role is required'),
  location: yup.string().required('Location is required'),
  locationType: yup.string().oneOf(['Remote', 'On-site', 'Hybrid']).required('Location type is required'),
  salary: yup.number().typeError('Salary must be a number').required('Salary range is required').min(0),
  platform: yup.string().required('Application platform is required'),
  status: yup.string().oneOf(['Applied', 'Interview Scheduled', 'Offer Received', 'Rejected']).required('Status is required'),
  appliedDate: yup.string().required('Applied date is required'),
  interviewDate: yup.string().optional(),
  notes: yup.string().optional(),
});

type FormData = yup.InferType<typeof schema>;

const AddApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addApplication, applications, updateApplication } = useApplications();
  const [isEdit, setIsEdit] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      status: 'Applied',
      locationType: 'On-site',
      appliedDate: new Date().toISOString().split('T')[0],
      salary: 0,
    }
  });

  useEffect(() => {
    if (id) {
      const app = applications.find(a => a.id === id);
      if (app) {
        setIsEdit(true);
        reset(app as any);
      }
    }
  }, [id, applications, reset]);

  const onSubmit = (data: FormData) => {
    if (isEdit && id) {
      updateApplication(id, data as any);
    } else {
      addApplication({ ...data, bookmarked: false } as any);
    }
    navigate('/applications');
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 font-bold text-sm mb-8 hover:text-indigo-600 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to list
      </button>

      <div className="glass rounded-[2.5rem] shadow-2xl border-white/5 p-8 sm:p-14">
          <div className="mb-12 border-l-4 border-indigo-500 pl-6">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            {isEdit ? 'Update Entry' : 'Manual Entry'}
          </h1>
          <p className="text-white/60 font-bold uppercase tracking-widest text-[10px] mt-2 italic shadow-sm">
            Register a new target development mission.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Role Info */}
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                   <Building2 className="w-3 h-3 text-indigo-400" /> Target Entity
                </label>
                <input 
                  {...register('companyName')}
                  placeholder="e.g. Google, Stripe, Vercel"
                  className={`w-full px-5 py-4 bg-white/5 border ${errors.companyName ? 'border-rose-500/50' : 'border-white/10'} rounded-2xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all font-bold shadow-inner`}
                />
                {errors.companyName && <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest">{errors.companyName.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                   <Briefcase className="w-3 h-3 text-indigo-400" /> Mission Role
                </label>
                <input 
                  {...register('role')}
                  placeholder="e.g. Lead UI Designer"
                  className={`w-full px-5 py-4 bg-white/5 border ${errors.role ? 'border-rose-500/50' : 'border-white/10'} rounded-2xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all font-bold shadow-inner`}
                />
                {errors.role && <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest">{errors.role.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                   <Globe className="w-3 h-3 text-indigo-400" /> Intel Source
                </label>
                <input 
                  {...register('platform')}
                  placeholder="e.g. LinkedIn, Internal Referral"
                  className={`w-full px-5 py-4 bg-white/5 border ${errors.platform ? 'border-rose-500/50' : 'border-white/10'} rounded-2xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all font-bold shadow-inner`}
                />
                {errors.platform && <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest">{errors.platform.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                   <DollarSign className="w-3 h-3 text-indigo-400" /> Salary Objective
                </label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40 font-bold">$</span>
                  <input 
                    type="number"
                    {...register('salary')}
                    placeholder="0"
                    className={`w-full pl-10 pr-5 py-4 bg-white/5 border ${errors.salary ? 'border-rose-500/50' : 'border-white/10'} rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all font-bold shadow-inner`}
                  />
                </div>
                {errors.salary && <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest">{errors.salary.message}</p>}
              </div>
            </div>

            {/* Logistics */}
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                   <MapPin className="w-3 h-3 text-indigo-400" /> Location Ops
                </label>
                <div className="flex gap-3">
                  <input 
                    {...register('location')}
                    placeholder="Location"
                    className={`flex-1 px-5 py-4 bg-white/5 border ${errors.location ? 'border-rose-500/50' : 'border-white/10'} rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold placeholder:text-white/30`}
                  />
                  <select 
                    {...register('locationType')}
                    className="px-4 py-4 bg-[#1e2330] border border-white/10 rounded-2xl text-[10px] font-black uppercase text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="On-site" className="bg-[#0b0e14]">On-site</option>
                    <option value="Remote" className="bg-[#0b0e14]">Remote</option>
                    <option value="Hybrid" className="bg-[#0b0e14]">Hybrid</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em]">
                   Pipeline Status
                </label>
                <select 
                  {...register('status')}
                  className="w-full px-5 py-4 bg-[#1e2330] border border-white/10 rounded-2xl text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="Applied" className="bg-[#0b0e14]">Applied</option>
                  <option value="Interview Scheduled" className="bg-[#0b0e14]">Interview Scheduled</option>
                  <option value="Offer Received" className="bg-[#0b0e14]">Offer Received</option>
                  <option value="Rejected" className="bg-[#0b0e14]">Rejected</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                     <Calendar className="w-3 h-3 text-indigo-400" /> Launch
                  </label>
                  <input 
                    type="date"
                    {...register('appliedDate')}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold text-white focus:outline-none focus:ring-2 color-scheme-dark"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                     <Calendar className="w-3 h-3 text-indigo-400" /> Interview
                  </label>
                  <input 
                    type="date"
                    {...register('interviewDate')}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold text-white focus:outline-none focus:ring-2 color-scheme-dark"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] flex items-center gap-2">
                   <StickyNote className="w-3 h-3 text-indigo-400" /> Field Notes
                </label>
                <textarea 
                  {...register('notes')}
                  rows={3}
                  placeholder="Key intel, salary details, networking connections..."
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all font-bold resize-none placeholder:text-white/30 shadow-inner"
                />
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex gap-4">
            <button 
              type="submit"
              className="flex-1 bg-indigo-600 text-white font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-500/20 flex items-center justify-center gap-3 active:scale-95"
            >
              <Save className="w-5 h-5" />
              {isEdit ? 'Sync Intel' : 'Initialize Mission'}
            </button>
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="px-8 glass text-white/60 font-black uppercase tracking-widest text-[10px] py-5 rounded-2xl hover:bg-white/10 transition-all border-white/10"
            >
              Abort
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddApplication;
