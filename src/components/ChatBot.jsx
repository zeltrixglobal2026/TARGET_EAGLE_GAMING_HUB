import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* 🟢 AI Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#39FF14] p-4 rounded-full shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:scale-110 transition-all duration-300 group"
        >
          <Bot className="text-black w-7 h-7" />
          <span className="absolute -top-12 right-0 bg-black/80 text-[#39FF14] text-[10px] px-2 py-1 rounded border border-[#39FF14]/30 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            ZELTRIX AI ONLINE
          </span>
        </button>
      )}

      {/* 🤖 Chat Window */}
      {isOpen && (
        <div className="bg-[#010809] border border-[#39FF14]/30 w-80 sm:w-96 h-[500px] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-4 border-b border-[#39FF14]/20 bg-[#39FF14]/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse"></div>
              <h3 className="text-[12px] font-bold tracking-widest uppercase">Zeltrix AI Assistant</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-[#39FF14] transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            <div className="bg-white/5 border border-white/10 p-3 rounded-lg text-xs leading-relaxed italic">
              <span className="text-[#39FF14] font-bold">SYSTEM:</span> Welcome to Zeltrix Arena. How can I assist your deployment today?
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-[#39FF14]/20 bg-black/40">
            <div className="relative">
              <input 
                type="text"
                placeholder="Type your command..."
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-4 pr-10 text-sm focus:outline-none focus:border-[#39FF14]/50 transition-all"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button className="absolute right-3 top-2.5 text-[#39FF14] hover:scale-110 transition-transform">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;