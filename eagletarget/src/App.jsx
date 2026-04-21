import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 

// Components Imports
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import MarketSection from './components/MarketSection';
import Leaderboard from './components/Leaderboard';
import LoginModal from './components/LoginModal';
import GameDownload from './components/GameDownload'; 
import PaymentPortal from './components/PaymentPortal';

// Pages Imports
import Config from './pages/Config'; 
 

function App() {
  // 🟢 States
  const [isAppMode, setIsAppMode] = useState(true); 
  const [activeTab, setActiveTab] = useState('home');
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // 🟢 PWA & Service Worker Logic
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(err => console.log("SW Error:", err));
    }
    
    const isPWA = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isPWA) {
      setIsAppMode(true);
    }
  }, []);

  // 🟢 Sidebar Wrapper
  const renderLayout = (content) => (
    <div className="flex items-start w-full min-h-screen bg-[#010809]">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />
      <div className={`flex-1 overflow-hidden transition-all duration-500 ${isSidebarOpen ? 'ml-72' : 'ml-0'}`}>
        {content}
      </div>
    </div>
  );

  // 🟢 Content Manager (Tab Logic)
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex flex-col w-full">
            {!isDetailOpen && <Hero />} 
            <div className="bg-[#010809] pt-10">
              {renderLayout(
                <ProjectsSection 
                  setActiveTab={setActiveTab} 
                  onDetailToggle={(isOpen) => setIsDetailOpen(isOpen)} 
                />
              )}
            </div>
          </div>
        );
      case 'arena':
        return renderLayout(<MarketSection />);
      case 'rankings':
        return renderLayout(<Leaderboard />);
      case 'library':
        return renderLayout(<GameDownload />);
      case 'settings':
        return renderLayout(<Config />);
      default:
        return <Hero />;
    }
  };

  // 🔴 LOCK SCREEN Logic
  if (!isAppMode) {
    return (
      <div className="min-h-screen bg-[#010809] flex flex-col items-center justify-center p-10 font-mono text-center">
        <div className="relative">
           <div className="absolute inset-0 bg-[#39FF14]/5 blur-[120px] rounded-full animate-pulse"></div>
           <h1 className="relative text-white text-6xl md:text-8xl font-black mb-6 tracking-tighter italic border-b-8 border-[#39FF14] leading-none">
             SYSTEM_<span className="text-[#39FF14]">LOCKED</span>
           </h1>
           <p className="relative text-[#39FF14] tracking-[0.5em] text-[10px] font-black mt-10 uppercase opacity-60 animate-pulse">
             Awaiting Target Eagle Core Installation...
           </p>
        </div>
      </div>
    );
  }

  // 🟢 FINAL RENDER
  return (
    <Router>
      <div className="bg-[#010809] min-h-screen text-white font-sans selection:bg-[#39FF14] selection:text-black">
        
        <Navbar onSignInClick={() => setLoginOpen(true)} />
        
        <main className="relative w-full overflow-x-hidden">
          <Routes>
            {/* Home Route - renderContent call ho raha hai tab navigation ke liye */}
            <Route path="/" element={renderContent()} /> 

            {/* Free Download Page */}
            <Route path="/download" element={<GameDownload />} /> 
            
            {/* Payment & Screenshot Upload Page */}
            <Route path="/pay" element={<PaymentPortal />} /> 
          </Routes>
        </main>

        <footer className="py-12 text-center border-t border-[#39FF14]/5 bg-black/40">
          <p className="text-[9px] tracking-[0.5em] uppercase font-black text-gray-500">
            TARGET EAGLE GLOBAL HUB v3.1.2 | <span className="text-[#39FF14]">ENCRYPTED_SESSION</span> | DEV: M. KHIZAR
          </p>
        </footer>

        <LoginModal isOpen={isLoginOpen} onClose={() => setLoginOpen(false)} />
        
      </div>
    </Router>
  );
}

export default App;