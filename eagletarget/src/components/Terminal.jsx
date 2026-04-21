import React, { useState, useEffect } from 'react';

const Terminal = () => {
  const [logs, setLogs] = useState(["[SYSTEM] Initializing Zeltrix..."]);
  const messages = [
    "Scanning for active bypasses...",
    "Injecting metadata into Cyber Strike...",
    "Bypassing EAC... [SUCCESS]",
    "Hardware ID: Verified.",
    "Updating Zeltrix database...",
    "Connection secure on Port 443."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => [...prev, `[LOG] ${messages[Math.floor(Math.random() * messages.length)]}`].slice(-5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black/60 border border-[#39FF14]/20 p-3 font-mono text-[8px] text-[#39FF14]/60 rounded">
      {logs.map((log, i) => <div key={i} className="mb-1">{log}</div>)}
    </div>
  );
};

export default Terminal; // 👈 Critical for image_4aa220.png