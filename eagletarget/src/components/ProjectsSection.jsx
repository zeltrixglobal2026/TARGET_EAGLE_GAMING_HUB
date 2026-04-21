import React, { useState } from 'react';
import StandardCard from './StandardCard';
import PremiumCard from './PremiumCard';

// Images Import
import img1 from '../assets/game_pic_01.png';
// ... baaki 7 images import kar lein

const ProjectsSection = () => {
  // 🟢 Data Array (7 games ko repeat karke 21+ banayenge)
  const gamesData = [
    { id: "01", title: "CYBER STRIKE", price: 0, image: img1 },
    { id: "02", title: "NEON RACER", price: 0, image: img1 },
    { id: "03", title: "HEX VOID", price: 0, image: img1 },
    { id: "04", title: "Z-ARENA", price: 0, image: img1 },
    { id: "05", title: "TECH STORM", price: 0, image: img1 },
    { id: "06", title: "VOID KNIGHT", price: 0, image: img1 },
    { id: "07", title: "CORE BREACH", price: 0, image: img1 },
  ];

  const premiumData = [
    { id: "p01", title: "GTA V", price: 5500, image: img1 },
    { id: "p02", title: "IGI 2", price: 1500, image: img1 },
    { id: "p03", title: "RED DEAD II", price: 7000, image: img1 },
    { id: "p04", title: "CYBERPUNK", price: 4500, image: img1 },
    { id: "p05", title: "ELDEN RING", price: 8000, image: img1 },
    { id: "p06", title: "TEKKEN 8", price: 6500, image: img1 },
    { id: "p07", title: "FORZA 5", price: 5000, image: img1 },
  ];

  // 🔄 SEAMLESS LOOP: Data ko 3 baar repeat karein taake kabhi gap na aaye
  const line1 = [...gamesData, ...gamesData, ...gamesData]; 
  const line2 = [...premiumData, ...premiumData, ...premiumData];

  return (
    <div className="w-full py-20 bg-transparent overflow-hidden space-y-24">
      
      {/* --- LINE 1: Standard Access --- */}
      <div className="relative">
        <h2 className="px-12 mb-8 text-[#39FF14] font-black text-xl tracking-[0.4em] italic uppercase">
          STANDARD_REPOSITORIES
        </h2>
        
        <div className="flex w-max animate-seamless-loop">
          {line1.map((game, i) => (
            <div key={i} className="px-3"> {/* Gap kam karne ke liye px-3 */}
              <StandardCard game={game} />
            </div>
          ))}
        </div>
      </div>

      {/* --- LINE 2: Premium Archives --- */}
      <div className="relative">
        <h2 className="px-12 mb-8 text-red-600 font-black text-xl tracking-[0.4em] italic uppercase">
          PREMIUM_VAULT_DECRYPTED
        </h2>
        
        <div className="flex w-max animate-seamless-reverse">
          {line2.map((game, i) => (
            <div key={i} className="px-3">
              <PremiumCard game={game} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        /* Seamless Loop Animation */
        @keyframes seamless-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); } /* 3 sets hain toh 33% par reset hoga */
        }

        @keyframes seamless-reverse {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }

        .animate-seamless-loop {
          display: flex;
          animation: seamless-scroll 40s linear infinite;
        }

        .animate-seamless-reverse {
          display: flex;
          animation: seamless-reverse 50s linear infinite;
        }

        /* Hover par slow ya pause karne ke liye */
        .animate-seamless-loop:hover, 
        .animate-seamless-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default ProjectsSection;