import React from 'react';
import { Home, LayoutGrid, Trophy, Library, Settings, LogOut } from 'lucide-react';
import Terminal from './Terminal'; 

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'home', icon: <Home size={20} />, label: 'Mainframe' },
    { id: 'arena', icon: <LayoutGrid size={20} />, label: 'Marketplace' },
    { id: 'rankings', icon: <Trophy size={20} />, label: 'Leaderboard' },
    { id: 'library', icon: <Library size={20} />, label: 'The Vault' },
    { id: 'settings', icon: <Settings size={20} />, label: 'Config' },
  ];

  return (
    // 'sticky' use kiya hai taake scroll karne par sidebar wahin rahe
    <aside className="w-72 min-h-screen bg-[#0a0a0a] border-r border-[#39FF14]/10 sticky top-0 flex flex-col">
      
      {/* 👤 Profile Section */}
      <div className="p-8 border-b border-[#39FF14]/5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded bg-[#39FF14]/20 border border-[#39FF14] flex items-center justify-center font-black text-[#39FF14] shadow-[0_0_15px_rgba(57,255,20,0.2)]">
            TE
          </div>
          <div>
            <h3 className="text-[11px] font-black tracking-widest text-white uppercase italic">TARGET EAGLE</h3>
            <p className="text-[9px] text-[#39FF14] font-bold uppercase animate-pulse">Rank: Elite</p>
          </div>
        </div>
      </div>

      {/* 🧭 Navigation */}
      <nav className="mt-8 px-4 flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === item.id 
                ? 'bg-[#39FF14] text-black shadow-[0_0_20px_rgba(57,255,20,0.3)]' 
                : 'text-gray-500 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </nav>

      {/* 🖥️ LIVE TERMINAL (Sidebar ke bottom mein) */}
      <div className="p-4 border-t border-[#39FF14]/5 bg-black/20">
        <Terminal />
        <button className="w-full mt-6 flex items-center gap-4 px-4 py-3 text-[10px] font-black text-red-500 hover:bg-red-500/10 rounded uppercase tracking-widest transition-colors">
          <LogOut size={16} /> Disconnect
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;