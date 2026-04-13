import React from 'react';

const TopAppBar = () => {
  return (
    <header className="w-full top-0 sticky z-40 bg-background/80 backdrop-blur-xl border-b border-outline-variant shadow-lg flex justify-between items-center px-8 h-16 shrink-0">
      <div className="flex items-center gap-6">
        <div className="relative group">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <span className="material-symbols-outlined text-lg">search</span>
          </span>
          <input 
            className="pl-10 pr-4 py-1.5 bg-surface-container-high border-none rounded-lg text-sm w-80 text-on-surface focus:ring-2 focus:ring-primary/20 transition-all placeholder-slate-500 outline-none" 
            placeholder="Institutional search..." 
            type="text"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95 text-slate-400">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95 text-slate-400">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95 text-slate-400">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
        
        <div className="h-8 w-[1px] bg-outline-variant"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white leading-tight">Alexander Sovereign</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Chief Auditor</p>
          </div>
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary/20">
            <img 
              alt="User profile photo" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtdD0E_rZYMJJ1rDTDrWNEoZ2dwSJap-IRzcetQMRw2gcJ9J9leCNkgG6rhxcaEKjbRJ2mh3Iw3aytusar0PfzcgzSQcpXZMiV9-5Rrc0Ozt0uXaF2fwhi2wKXhrF8dkxFoaS2xz0R7D347bjQgEl07mga4wydxE8TGfhW7BQfIF6J4m1LwwStbpIpYbDxLyoUUe9uF8hNHEjOlP6YrMo4MvQ7kZ3cbNzs3Z-2soe10P7mBHqwBfTeGZcR0akgaA6IHIdqyDxx-v6s"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopAppBar;
