import React from 'react';

const GameDetails = ({ game, setActiveTab, onClose }) => {
  if (!game) return null;

  return (
    <div className="fixed inset-0 z- bg-[#010809] w-full h-full overflow-y-auto p-6 md:p-16 flex flex-col animate-in slide-in-from-bottom-5 duration-300">
      
      {/* RETURN BUTTON */}
      <button 
        onClick={onClose}
        className="text-[#39FF14] text-[10px] mb-12 uppercase tracking-[0.6em] hover:brightness-150 transition-all w-fit font-black border-b border-[#39FF14]/20 pb-1"
      >
        {"<<<"} BACK_TO_DATABASE
      </button>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT: VISUAL DATA */}
        <div className="relative group border border-[#39FF14]/30 bg-black p-2">
          <img 
            src={game.image} 
            alt={game.title} 
            className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-all"
          />
          <div className="absolute top-4 left-4 bg-[#39FF14] text-black text-[8px] font-black px-2 py-1 uppercase tracking-tighter">
            Live_Feed_Active
          </div>
        </div>

        {/* RIGHT: TEXT DATA */}
        <div className="space-y-8">
          <div>
            <h1 className="text-7xl font-black italic text-white uppercase tracking-tighter leading-none mb-2">
              {game.title}
            </h1>
            <p className="text-[#39FF14] font-mono text-xs uppercase tracking-[0.4em] font-bold">
              Build_Version: {game.version}
            </p>
          </div>

          <div className="h-[1px] w-full bg-gradient-to-r from-[#39FF14]/40 to-transparent"></div>

          <p className="text-gray-400 text-sm leading-relaxed font-medium max-w-md">
            {game.description}
          </p>
          
          <div className="flex gap-4 pt-4">
            <button 
              onClick={() => setActiveTab('payment')}
              className="px-12 py-4 bg-[#39FF14] text-black font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)]"
            >
              INITIALIZE_DOWNLOAD
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER DECORATION */}
      <div className="mt-auto pt-20 flex justify-between items-end opacity-20">
        <div className="text-[10px] font-mono text-[#39FF14]">SECURE_CONNECTION: 100%</div>
        <div className="text-[10px] font-mono text-[#39FF14]">ZELTRIX_CORE_v2.0</div>
      </div>
    </div>
  );
};

export default GameDetails;