import React from 'react';
import heroBg from '../assets/image.png'; 
import eagleLogo from '../assets/logo.png'; 

const Hero = () => {
  return (
    <div className="relative w-full h-screen min-h-[1000px] flex flex-col items-center justify-start pt-40 md:pt-60 text-center overflow-hidden bg-[#010809]">
      
      {/* 🌌 Background Layer */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="Background" className="w-full h-full object-cover opacity-40 scale-125 animate-[pulse_10s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#010809_100%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#010809] via-transparent to-[#010809]"></div>
      </div>

      {/* ⚙️ THE ULTRA MACHINE (Logo) */}
      <div className="relative z-30 mb-24 mt-20 flex items-center justify-center scale-90 md:scale-110">
        <div className="absolute w-[700px] h-[700px] bg-[#39FF14]/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute w-[620px] h-[620px] border-[1px] border-[#39FF14]/20 rounded-full animate-[spin_15s_linear_infinite]"></div>
        <div className="absolute w-[540px] h-[540px] border-t-4 border-b-4 border-l-4 border-[#39FF14] rounded-full animate-[spin_3s_linear_infinite] shadow-[0_0_60px_rgba(57,255,20,0.4)]"></div>
        <div className="absolute w-[460px] h-[460px] border-2 border-dotted border-[#39FF14]/40 rounded-full animate-[spin-reverse_2s_linear_infinite]"></div>
        <div className="absolute w-[360px] h-[360px] border-y-2 border-[#39FF14] rounded-full animate-[spin_1s_linear_infinite] shadow-[inset_0_0_40px_rgba(57,255,20,0.6)]"></div>

        <div className="relative w-60 h-60 rounded-full border-[6px] border-[#39FF14] bg-black z-40 p-1 shadow-[0_0_100px_rgba(57,255,20,0.8)] animate-[pulse_2s_ease-in-out_infinite]">
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <img src={eagleLogo} alt="Logo" className="w-full h-full object-cover scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#39FF14]/50 to-transparent animate-pulse"></div>
            <div className="absolute inset-0 bg-[#39FF14]/10 opacity-20 mix-blend-overlay animate-[ping_3s_linear_infinite]"></div>
          </div>
        </div>

        <div className="absolute w-[560px] h-[560px] animate-[spin_12s_linear_infinite] z-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[#39FF14] text-[12px] font-black">01</div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[#39FF14] text-[12px] font-black">10</div>
        </div>
      </div>

      {/* ⚡ CONTENT LAYER (Shifted Down + Small Text) */}
      <div className="z-40 flex flex-col items-center mt-24"> {/* 🟢 mt-24 se text mazeed niche chala gaya */}
        <div className="overflow-hidden">
          {/* ✅ Small size text (text-6xl) */}
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase italic leading-none animate-[slide-up_1.2s_cubic-bezier(0.23,1,0.32,1)]">
            TARGET <span className="text-[#39FF14] drop-shadow-[0_0_30px_rgba(57,255,20,0.7)]">EAGLE</span>
          </h1>
        </div>
        
        <div className="relative mt-6 flex items-center justify-center">
            <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#39FF14] to-transparent animate-[pulse_1s_infinite]"></div>
            {/* ✅ Smaller sub-text */}
            <p className="relative text-[10px] md:text-[14px] tracking-[0.8em] text-[#39FF14] font-black uppercase italic py-4 px-16 backdrop-blur-md bg-black/20 border-y border-[#39FF14]/30">
              SYSTEM ONLINE // CORE ACTIVE
            </p>
        </div>

        {/* Dynamic Scroll Indicator */}
        <div className="mt-28 flex flex-col items-center gap-4 opacity-30">
            <span className="text-[8px] uppercase tracking-[0.5em] font-black text-gray-500 animate-pulse">Scanning Archives</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-[#39FF14] via-[#39FF14]/50 to-transparent animate-[scroll-line_2s_ease-in-out_infinite]"></div>
        </div>
      </div>      

      <style>{`
        @keyframes spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes slide-up { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes scroll-line { 0% { height: 0; opacity: 0; } 50% { height: 60px; opacity: 1; } 100% { height: 0; opacity: 0; } }
      `}</style>
    </div>
  );
};

export default Hero;