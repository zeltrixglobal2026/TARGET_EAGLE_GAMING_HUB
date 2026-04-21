import React, { useState, useEffect } from 'react';

import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

const MarketSection = ({ setActiveTab }) => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [userPurchases, setUserPurchases] = useState([]);

  // 1. Check User Purchases from Firestore
  useEffect(() => {
    const fetchPurchases = async () => {
      if (auth.currentUser) {
        const userDoc = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (userDoc.exists()) {
          setUserPurchases(userDoc.data().purchasedGames || []);
        }
      }
    };
    fetchPurchases();
  }, []);

  const games = [
    { id: 'gta_01', title: 'GTA V Premium Mod', desc: 'Advanced Trainer with bypass.', price: 500, downloadUrl: 'https://link-to-your-game.com/setup.zip' },
    { id: 'rdr_02', title: 'RDR 2 Engine Fix', desc: 'Optimization for low-end PCs.', price: 300, downloadUrl: 'https://link.com/rdr2.zip' }
  ];

  // 2. Download Logic
  const handleDownload = (game) => {
    if (userPurchases.includes(game.id)) {
      window.open(game.downloadUrl, '_blank'); // Paid user: Download start
    } else {
      alert("UNAUTHORIZED: Payment Required.");
      setActiveTab('payment'); // Unpaid user: Go to payment tab
    }
  };

  return (
    <div className="p-10 text-white min-h-screen">
      {selectedGame ? (
        // --- 📂 DETAIL PAGE VIEW ---
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-5">
          <button onClick={() => setSelectedGame(null)} className="text-[#39FF14] text-[10px] mb-8 uppercase tracking-widest hover:underline">
            {"<"} Back to Database
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border border-[#39FF14]/20 p-10 bg-black/40">
            <div className="h-64 bg-black border border-white/5 flex items-center justify-center">
              <span className="text-[#39FF14] animate-pulse font-mono uppercase">Preview_Not_Available</span>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-4xl font-black italic uppercase">{selectedGame.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{selectedGame.desc}</p>
              
              <div className="pt-6 border-t border-white/5">
                <p className="text-[#39FF14] font-black text-2xl mb-4">Rs. {selectedGame.price}</p>
                
                <button 
                  onClick={() => handleDownload(selectedGame)}
                  className="w-full py-4 bg-[#39FF14] text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-white transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)]"
                >
                  {userPurchases.includes(selectedGame.id) ? "INITIALIZE DOWNLOAD" : "PURCHASE LICENSE"}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // --- 🃏 GRID VIEW (All Cards) ---
        <div className="flex overflow-x-auto py-10 no-scrollbar">
          {games.map(game => (
            <ProjectCard key={game.id} game={game} onAnalyze={(g) => setSelectedGame(g)} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MarketSection;