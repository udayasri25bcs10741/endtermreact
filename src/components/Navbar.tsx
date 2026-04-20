import { Search, Bell, Settings } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-[#0b0e14]/40 backdrop-blur-md border-b border-white/5 z-30 px-6 sm:px-8">
      <div className="h-full flex items-center justify-between gap-4">
        <div className="hidden sm:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <input 
              type="text" 
              placeholder="Search applications..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all shadow-inner font-bold"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2.5 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-all relative group">
            <Bell className="w-5 h-5" />
            <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-[#0b0e14] group-hover:scale-110 transition-transform"></span>
          </button>
          <div className="w-px h-6 bg-white/10 mx-1 hidden sm:block"></div>
          <button className="flex items-center gap-2 group p-1.5 hover:bg-white/5 rounded-xl transition-all">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 shadow-lg shadow-indigo-500/20 text-white flex items-center justify-center font-bold text-xs">
              S
            </div>
            <span className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors hidden md:block">
              Santhosh
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
