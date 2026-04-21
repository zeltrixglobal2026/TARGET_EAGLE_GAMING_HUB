import React, { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';

const Navbar = ({ onSignInClick }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const userDoc = doc(db, "users", currentUser.uid);
        onSnapshot(userDoc, (docSnap) => {
          if (docSnap.exists()) setUserData(docSnap.data());
        });
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 px-6 py-4 ${
      scrolled ? 'bg-black/80 backdrop-blur-md border-b border-[#39FF14]/30 shadow-[0_0_20px_rgba(57,255,20,0.2)]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* 🔥 LOGO: Animated & Neon */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-12 h-12 flex items-center justify-center border-2 border-[#39FF14] rounded-lg rotate-45 group-hover:rotate-[225deg] transition-all duration-700 bg-black shadow-[0_0_15px_#39FF14]">
            <span className="text-[#39FF14] font-black text-2xl -rotate-45 group-hover:-rotate-[225deg] transition-all duration-700 italic">TE</span>
          </div>
          <div className="flex flex-col ml-2">
            <span className="text-white font-black tracking-[0.3em] text-lg italic group-hover:text-[#39FF14] transition-colors">TARGET</span>
            <span className="text-[#39FF14] text-[8px] tracking-[0.5em] font-bold uppercase opacity-70">EAGLE Gaming</span>
          </div>
        </div>

        {/* 🚀 NAVIGATION LINKS (Desktop) */}
        <div className="hidden md:flex items-center gap-8 text-[11px] font-black tracking-[0.2em] text-white/60">
          {['HOME', 'ARENA', 'MARKET', 'LEADERBOARD'].map((item) => (
            <a key={item} href="#" className="hover:text-[#39FF14] hover:drop-shadow-[0_0_5px_#39FF14] transition-all duration-300 relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#39FF14] group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* 🛠️ AUTH SECTION */}
        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4 bg-white/5 p-1 pr-4 rounded-full border border-white/10 hover:border-[#39FF14]/50 transition-all">
              {/* 📸 AVATAR: Text-based for now (Zero Errors) */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#39FF14] to-[#000] flex items-center justify-center text-black font-black text-sm border border-[#39FF14] shadow-[0_0_10px_rgba(57,255,20,0.4)]">
                {userData?.name?.charAt(0).toUpperCase() || 'P'}
              </div>
              
              <div className="flex flex-col">
                <span className="text-[10px] text-white font-bold tracking-wider">{userData?.name || 'PILOT'}</span>
                <button 
                  onClick={() => signOut(auth)} 
                  className="text-[8px] text-red-500 font-black hover:text-white transition-colors text-left tracking-tighter"
                >
                  DISCONNECT
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={onSignInClick}
              className="relative px-8 py-2 bg-transparent border border-[#39FF14] text-[#39FF14] font-black text-[11px] tracking-[0.2em] uppercase overflow-hidden group transition-all duration-300 hover:shadow-[0_0_20px_#39FF14]"
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">JOIN ARENA</span>
              <div className="absolute top-0 left-0 w-0 h-full bg-[#39FF14] group-hover:w-full transition-all duration-500"></div>
            </button>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;