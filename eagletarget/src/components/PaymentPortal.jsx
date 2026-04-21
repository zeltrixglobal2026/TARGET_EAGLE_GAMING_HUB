import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, Smartphone, Banknote, ArrowLeft, Lock, Upload, CheckCircle } from 'lucide-react';

const PaymentPortal = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedGame } = location.state || { selectedGame: { title: "PREMIUM_ACCESS", price: "1500" } };

  // States
  const [transactionID, setTransactionID] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(transactionID.length < 5) return alert("Please enter a valid Transaction ID");
    setIsSubmitted(true);
    // Yahan Firebase logic aayega baad mein
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#050000] flex flex-col items-center justify-center p-10 text-center">
        <CheckCircle size={80} className="text-[#39FF14] mb-6 animate-bounce" />
        <h1 className="text-3xl font-black italic uppercase text-white mb-4 tracking-widest">Request_Submitted</h1>
        <p className="text-gray-400 text-xs uppercase tracking-widest max-w-md leading-relaxed">
          Your payment for <span className="text-[#39FF14]">{selectedGame.title}</span> is under verification. 
          The download link will be sent to your registered email once the Hash is confirmed.
        </p>
        <button onClick={() => navigate('/')} className="mt-10 text-[10px] text-red-500 font-black uppercase tracking-widest border-b border-red-500 pb-1">
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050000] text-white pt-28 pb-20 px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-red-500 text-[10px] font-black uppercase tracking-widest mb-8">
          <ArrowLeft size={14} /> Back to Vault
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-red-950/10 border border-red-900/30 p-6 rounded-sm">
              <h3 className="text-[10px] font-black text-red-500 tracking-[0.3em] uppercase mb-4">Invoice_Details</h3>
              <p className="text-xl font-black italic uppercase tracking-tighter mb-1">{selectedGame.title}</p>
              <p className="text-red-500 font-mono text-lg">PKR {selectedGame.price}</p>
            </div>
            
            {/* Payment Details Section */}
            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-sm">
              <p className="text-[9px] text-gray-500 uppercase font-black mb-2 tracking-widest">Official_Accounts</p>
              <div className="space-y-3">
                <div className="text-[10px]"><span className="text-red-500 font-bold">JazzCash:</span> 03xx-xxxxxxx</div>
                <div className="text-[10px]"><span className="text-green-500 font-bold">EasyPaisa:</span> 03xx-xxxxxxx</div>
              </div>
            </div>
          </div>

          {/* Verification Form */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-black italic uppercase tracking-widest text-white mb-8">
              PAYMENT_<span className="text-red-600">VERIFICATION</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Transaction ID Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Transaction ID / TRX ID</label>
                <input 
                  type="text" 
                  required
                  placeholder="ENTER_ID_HERE"
                  className="w-full bg-black/50 border border-white/10 p-4 font-mono text-red-500 focus:border-red-600 outline-none transition-all"
                  value={transactionID}
                  onChange={(e) => setTransactionID(e.target.value)}
                />
              </div>

              {/* File Upload Placeholder */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Upload Screenshot (Proof)</label>
                <div className="border-2 border-dashed border-white/10 p-10 text-center hover:border-red-600/50 transition-all cursor-pointer bg-white/5 group">
                  <Upload className="mx-auto text-gray-500 group-hover:text-red-500 mb-4" />
                  <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Drop Image or Click to Browse</p>
                </div>
              </div>

              {/* Security Banner */}
              <div className="flex items-center gap-4 p-4 bg-red-600/5 border border-red-600/20 rounded-sm">
                <ShieldCheck className="text-red-600" size={20} />
                <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">
                  Staff will verify your payment within 30-60 minutes. Do not share your TRX ID with anyone.
                </p>
              </div>

              <button type="submit" className="w-full py-5 bg-red-600 text-white font-black text-xs tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all">
                SUBMIT_FOR_VERIFICATION
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPortal;