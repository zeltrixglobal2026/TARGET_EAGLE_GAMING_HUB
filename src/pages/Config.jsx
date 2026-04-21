import React from 'react';
import { HardDrive, Trash2, FileCode, ShieldCheck, AlertTriangle } from 'lucide-react';

const Config = () => {
  
  // 🟢 UNINSTALLER LOGIC: Saara data wipe karne ke liye
  const handleDeepUninstall = async () => {
    const confirmPurge = window.confirm("WARNING: This will wipe all Core Data and reset the App. Proceed?");
    
    if (confirmPurge) {
      // 1. Clear Storage
      localStorage.clear();
      sessionStorage.clear();

      // 2. Clear Browser Cache (Files & Images)
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(name => caches.delete(name)));
      }

      // 3. Unregister Service Workers (Asli App Uninstallation)
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (let registration of registrations) {
          await registration.unregister();
        }
      }

      alert("SYSTEM PURGED: All Target Eagle data has been removed from this device.");
      window.location.href = "/"; // Reset to home
    }
  };

  return (
    <div className="min-h-screen bg-[#010809] text-white pt-32 px-10 pb-20">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-12 border-b border-[#39FF14]/10 pb-8">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase mb-2">
            System <span className="text-[#39FF14] drop-shadow-[0_0_10px_#39FF14]">Configuration</span>
          </h1>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em]">
            Target Eagle Core v1.0.4 // Security Protocol Active
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* 📂 CORE FILES SECTION */}
          <div className="space-y-6">
            <h2 className="flex items-center gap-2 text-[#39FF14] font-bold uppercase text-sm tracking-widest italic">
              <HardDrive size={18} /> Local Storage Files
            </h2>
            
            <div className="space-y-3">
              {/* Virtual Setup File */}
              <div className="bg-white/5 border border-white/10 p-5 rounded-lg flex items-center justify-between group hover:border-[#39FF14]/40 transition-all">
                <div className="flex items-center gap-4">
                  <FileCode className="text-[#39FF14]" size={24} />
                  <div>
                    <p className="text-sm font-bold text-white">target_eagle_setup.msi</p>
                    <p className="text-[10px] text-gray-500 uppercase">Application Core Installer</p>
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">114.2 MB</span>
              </div>

              {/* Virtual License File */}
              <div className="bg-white/5 border border-white/10 p-5 rounded-lg flex items-center justify-between group hover:border-[#39FF14]/40 transition-all">
                <div className="flex items-center gap-4">
                  <ShieldCheck className="text-[#39FF14]" size={24} />
                  <div>
                    <p className="text-sm font-bold text-white">secure_license.key</p>
                    <p className="text-[10px] text-gray-500 uppercase">Hardware ID Encryption</p>
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">4 KB</span>
              </div>
            </div>
          </div>

          {/* ⚠️ MAINTENANCE SECTION (Uninstaller) */}
          <div className="space-y-6">
            <h2 className="flex items-center gap-2 text-red-600 font-bold uppercase text-sm tracking-widest italic">
              <AlertTriangle size={18} /> System Maintenance
            </h2>

            <div className="bg-red-600/5 border border-red-600/20 p-8 rounded-xl text-center">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-red-600/10 rounded-full">
                  <Trash2 size={40} className="text-red-600" />
                </div>
              </div>
              
              <h3 className="text-lg font-black uppercase mb-3">Deep Uninstall</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-8">
                Run the uninstaller to wipe all cached games, credentials, and local core files. 
                This action is <span className="text-red-500 font-bold underline">irreversible</span>.
              </p>

              <button 
                onClick={handleDeepUninstall}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded uppercase tracking-[0.2em] transition-all shadow-[0_10px_30px_rgba(220,38,38,0.2)] active:scale-95"
              >
                Launch Uninstall_Core.exe
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Config;