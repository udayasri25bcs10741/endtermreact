import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, PlusCircle, BarChart3, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Sidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'My Applications', icon: Briefcase, path: '/applications' },
    { name: 'Add Application', icon: PlusCircle, path: '/applications/new' },
    { name: 'Analytics', icon: BarChart3, path: '/analytics' },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-slate-200"
      >
        {isOpen ? <X className="w-6 h-6 text-slate-600" /> : <Menu className="w-6 h-6 text-slate-600" />}
      </button>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black opacity-20 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 bottom-0 z-45 glass-dark w-64 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="flex flex-col h-full">
          <div className="p-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">Smart<span className="text-indigo-400">Track</span></span>
            </Link>
          </div>

          <nav className="flex-1 px-4 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-200 group
                    ${isActive 
                      ? 'bg-white/10 text-white border border-white/10 shadow-lg shadow-indigo-500/10' 
                      : 'text-white/70 hover:bg-white/5 hover:text-white'}
                  `}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-400'}`} />
                  <span className="font-semibold text-sm tracking-wide">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-6">
            <div className="glass p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                  <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white leading-tight">Santhosh</p>
                  <p className="text-[10px] text-white/60 truncate uppercase tracking-widest font-bold mt-0.5">Premium Plan</p>
                </div>
              </div>
              <button className="w-full py-2.5 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-[10px] font-bold text-indigo-300 uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
