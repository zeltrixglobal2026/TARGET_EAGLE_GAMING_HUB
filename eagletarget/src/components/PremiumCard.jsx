import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const PremiumCard = ({ game }) => {
  const navigate = useNavigate();

  return (
    <div className="flex-shrink-0 bg-[#080101] border border-red-900/30 p-6 rounded-sm hover:border-red-600 transition-all duration-300 w-[280px] h-[260px] flex flex-col justify-between shadow-[0_0_30px_rgba(255,0,0,0.1)] relative group overflow-hidden">
      <div className="relative z-10">
        <div className="h-24 bg-black/80 border border-white/5 mb-4 overflow-hidden relative">
          <img src={game.image} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-80 transition-all duration-500" alt={game.title} />
          <div className="absolute top-2 left-2 flex gap-2">
            <span className="bg-red-600 text-white text-[7px] font-black px-2 py-1 uppercase tracking-widest flex items-center gap-1">
              <ShieldAlert size={8} /> PREMIUM
            </span>
          </div>
        </div>
        <h3 className="text-white font-black text-[11px] tracking-widest uppercase italic truncate">{game.title}</h3>
        <p className="text-red-500/60 text-[9px] uppercase font-bold mt-1 tracking-tighter">High-End Hardware Required</p>
      </div>

      <button 
        onClick={() => navigate('/download', { state: { selectedGame: game } })}
        className="w-full py-3 mt-4 border border-red-600/50 text-red-500 text-[9px] font-black tracking-widest hover:bg-red-600 hover:text-white transition-all relative z-50 shadow-[0_0_15px_rgba(220,38,38,0.2)]"
      >
        PURCHASE - PKR {game.price}
      </button>
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
};

export default PremiumCard;