import React, { useState } from 'react';
import { db, auth } from '../firebase'; // Auth import karna lazmi hai
import { addDoc, collection } from 'firebase/firestore';

const BankPaymentSection = ({ onLoginClick }) => {
  const [screenshot, setScreenshot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tid, setTid] = useState('');

  // 🛡️ User authentication check
  const currentUser = auth.currentUser;

  const bankDetails = {
    bankName: "Meezan Bank",
    accountTitle: "Muhammad Khizar Mughal",
    accountNumber: "01020304050607",
    iban: "PK70MEZN0000000102030405",
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return; // Extra safety check

    setLoading(true);
    try {
      // Yahan hum payment request database mein save kar rahe hain
      await addDoc(collection(db, "payment_requests"), {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        transactionId: tid,
        status: "pending",
        timestamp: new Date(),
      });
      
      alert("TRANSACTION LOGGED: Awaiting Verification by Zeltrix Admins.");
    } catch (error) {
      alert("Error logging transaction: " + error.message);
    }
    setLoading(false);
  };

  // 🚫 Agar user login nahi hai to ye view dikhao
  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-10 bg-[#010809]">
        <div className="w-20 h-20 border-2 border-red-500/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
           <span className="text-red-500 text-4xl">!</span>
        </div>
        <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4">
          RESTRICTED <span className="text-red-500">ACCESS</span>
        </h2>
        <p className="text-gray-500 text-xs tracking-widest mb-8 max-w-xs uppercase leading-relaxed">
          Identity verification required to access financial nodes. Please authorize your session.
        </p>
        <button 
          onClick={onLoginClick}
          className="px-10 py-4 border-2 border-[#39FF14] text-[#39FF14] font-black text-[10px] tracking-[0.4em] hover:bg-[#39FF14] hover:text-black transition-all"
        >
          INITIALIZE LOGIN
        </button>
      </div>
    );
  }

  // ✅ Agar user login hai to asal content dikhao
  return (
    <div className="p-8 bg-[#010809] min-h-screen text-white animate-in fade-in duration-700">
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-3xl font-black italic tracking-tighter uppercase text-[#39FF14]">
          Secure <span className="text-white">Transaction</span>
        </h2>
        <div className="w-20 h-1 bg-[#39FF14] mt-2 shadow-[0_0_10px_#39FF14]"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Side: Bank Details */}
        <div className="bg-black/40 border border-[#39FF14]/20 p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 text-[10px] text-[#39FF14]/30 font-bold uppercase tracking-widest">
            Official Node
          </div>
          <h3 className="text-xs font-black text-[#39FF14] tracking-[0.5em] mb-8 uppercase">Transfer Credentials</h3>
          
          <div className="space-y-6">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Bank Entity</p>
              <p className="text-xl font-bold italic">{bankDetails.bankName}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Account Holder</p>
              <p className="text-xl font-bold italic">{bankDetails.accountTitle}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Account Number</p>
              <p className="text-xl font-mono text-[#39FF14]">{bankDetails.accountNumber}</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8">
          <h3 className="text-xs font-black text-white tracking-[0.5em] mb-8 uppercase">Submit Proof</h3>
          <form onSubmit={handlePaymentSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase font-bold">Transaction ID</label>
              <input 
                type="text" 
                value={tid}
                onChange={(e) => setTid(e.target.value)}
                placeholder="TID_000000000"
                className="w-full bg-black/50 border border-white/10 p-4 text-sm focus:border-[#39FF14] outline-none transition-all text-white font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase font-bold">Screenshot</label>
              <div className="relative border-2 border-dashed border-[#39FF14]/20 p-8 text-center hover:border-[#39FF14]/50 transition-all cursor-pointer">
                <input 
                  type="file" 
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                  onChange={(e) => setScreenshot(e.target.files)}
                  required
                />
                <p className="text-xs text-gray-400">
                  {screenshot ? <span className="text-[#39FF14] font-mono">{screenshot.name}</span> : "DROP RECEIPT OR CLICK TO UPLOAD"}
                </p>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-[#39FF14] text-black font-black uppercase tracking-[0.4em] text-[10px] hover:bg-white transition-all shadow-[0_0_20px_rgba(57,255,20,0.2)] disabled:opacity-50"
            >
              {loading ? "INITIALIZING UPLOAD..." : "VERIFY TRANSACTION"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BankPaymentSection;