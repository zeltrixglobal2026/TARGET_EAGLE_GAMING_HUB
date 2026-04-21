import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, ShieldCheck, Zap, Cpu, HardDrive, FileArchive, ArrowLeft } from 'lucide-react';

const GameDownload = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // 1. Initial State: Pehle location check karega, phir localStorage
  const [selectedGame, setSelectedGame] = useState(() => {
    if (location.state?.selectedGame) {
      // Data ko save kar lo taake reload pe kaam aaye
      localStorage.setItem('active_download', JSON.stringify(location.state.selectedGame));
      return location.state.selectedGame;
    }
    const saved = localStorage.getItem('active_download');
    return saved ? JSON.parse(saved) : null;
  });

  // Agar user direct link pe aaye aur koi data na ho
  if (!selectedGame) {
    return (
      <div className="min-h-screen bg-[#010809] flex flex-col items-center justify-center gap-4">
        <p className="text-[#39FF14] font-mono animate-pulse uppercase tracking-widest text-sm">
          CRITICAL_ERROR: SESSION_EXPIRED_OR_NO_DATA...
        </p>
        <button 
          onClick={() => navigate('/')}
          className="text-white/50 hover:text-[#39FF14] text-[10px] font-bold border border-[#39FF14]/20 px-6 py-2 rounded uppercase transition-all bg-[#39FF14]/5"
        >
          Return to Command Center
        </button>
      </div>
    );
  }

  const handleDownload = (e) => {
    e.preventDefault();

    if (selectedGame.price > 0) {
      alert("PREMIUM ACCESS REQUIRED: Please complete the payment portal.");
      return;
    }

    const downloadUrl = `/downloads/${selectedGame.id}.zip`; 
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.setAttribute('download', `${selectedGame.title}_Zeltrix.zip`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#010809] text-white pt-24 pb-20 px-6 sm:px-10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* BACK BUTTON */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-[#39FF14]/60 hover:text-[#39FF14] transition-all mb-8 text-[10px] font-black tracking-[0.2em] uppercase group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to Projects
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT: Game Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-black/40 border border-[#39FF14]/20 p-6 rounded-2xl text-center relative overflow-hidden group">
              <div className="w-full aspect-video bg-gray-900 rounded-xl mb-6 overflow-hidden border border-white/5">
                <img 
                  src={selectedGame.image} 
                  alt={selectedGame.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
                />
              </div>
              <h1 className="text-2xl font-black italic uppercase tracking-tighter text-[#39FF14]">
                {selectedGame.title}
              </h1>
              <div className="flex justify-center gap-4 mt-4">
                 <span className="text-[9px] bg-[#39FF14]/10 text-[#39FF14] px-3 py-1 rounded border border-[#39FF14]/20 font-bold uppercase">v{selectedGame.version || "1.0.0"}</span>
                 <span className="text-[9px] bg-red-500/10 text-red-500 px-3 py-1 rounded border border-red-500/20 font-bold uppercase">{selectedGame.price > 0 ? "Premium" : "Free"}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Portal */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white/5 border border-white/10 p-8 sm:p-12 rounded-2xl relative overflow-hidden">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-[#39FF14]/10 rounded-lg">
                  <HardDrive className="text-[#39FF14]" size={28} />
                </div>
                <h2 className="text-2xl font-black uppercase italic tracking-widest">Secure Portal</h2>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-8">
                <button 
                  onClick={handleDownload}
                  className="w-full sm:w-auto px-12 py-5 bg-[#39FF14] text-black font-black uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:shadow-[0_0_50px_rgba(57,255,20,0.4)] transition-all flex items-center justify-center gap-4 group active:scale-95"
                >
                  <Download size={18} className="group-hover:animate-bounce" /> 
                  {selectedGame.price > 0 ? "PAY & DOWNLOAD" : "START DOWNLOAD"}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GameDownload;