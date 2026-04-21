import React from 'react';
import { useNavigate } from 'react-router-dom';

const StandardCard = ({ game, onAnalyze }) => {
  const navigate = useNavigate();

  return (
    <div className="flex-shrink-0 bg-[#050505] border border-[#39FF14]/20 p-6 rounded-sm hover:border-[#39FF14] transition-all duration-300 w-[280px] h-[260px] flex flex-col justify-between shadow-2xl relative group overflow-hidden">
      <div className="relative z-10">
        <div className="h-24 bg-black/80 border border-white/5 mb-4 overflow-hidden relative">
          <img src={game.image} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500" alt={game.title} />
          <span className="absolute top-2 left-2 bg-[#39FF14] text-black text-[7px] font-black px-2 py-1 uppercase tracking-widest">FREE ACCESS</span>
        </div>
        <h3 className="text-white font-black text-[11px] tracking-widest uppercase italic truncate">{game.title}</h3>
        <p className="text-gray-500 text-[9px] uppercase font-bold mt-1">{game.desc}</p>
      </div>

      <button 
        onClick={() => navigate('/download', { state: { selectedGame: game } })}
        className="w-full py-3 mt-4 border border-[#39FF14]/40 text-[#39FF14] text-[9px] font-black tracking-widest hover:bg-[#39FF14] hover:text-black transition-all relative z-50"
      >
        DOWNLOAD DATA
      </button>
      <div className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
};

export default StandardCard;