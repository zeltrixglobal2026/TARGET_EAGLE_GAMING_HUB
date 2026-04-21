import React, { useState } from 'react';
import { auth, db } from '../firebase'; 
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendEmailVerification 
} from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';

const LoginModal = ({ isOpen, onClose }) => {
  // Mode switch karne ke liye state (Login ya Signup)
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLoginMode) {
        // --- LOGIN LOGIC ---
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
        alert("Access Granted! Welcome back.");
        onClose();
      } else {
        // --- SIGNUP LOGIC ---
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        
        // Email verification bhejna (Optional but good)
        await sendEmailVerification(userCredential.user);
        
        // Firestore mein data save karna
        await setDoc(doc(db, "users", userCredential.user.uid), {
          name: formData.fullName,
          email: formData.email,
          createdAt: new Date()
        });

        alert("Profile Initialized! Please verify your email.");
        onClose();
      }
    } catch (error) { 
      alert(error.message); 
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 overflow-hidden">
      {/* 🌑 Overlay with Blur */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fadeIn" onClick={onClose}></div>
      
      {/* 🚀 MAIN MODAL CONTAINER */}
      <div className="relative w-full max-w-md bg-[#010809] border-2 border-[#39FF14]/30 p-10 rounded-sm 
        shadow-[0_0_100px_rgba(57,255,20,0.2)] transform transition-all animate-slideUp">
        
        {/* Decorations */}
        <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-[#39FF14]/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
        
        {/* 🛡️ HEADER SECTION */}
        <div className="relative z-10 mb-10 text-center">
          <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">
            ARENA <span className="text-[#39FF14] drop-shadow-[0_0_10px_#39FF14]">
              {isLoginMode ? 'LOGIN' : 'ACCESS'}
            </span>
          </h2>
          <div className="w-20 h-[2px] bg-[#39FF14] mx-auto mt-2 shadow-[0_0_10px_#39FF14]"></div>
          <p className="text-[9px] tracking-[0.4em] text-gray-500 mt-4 font-bold">
            {isLoginMode ? 'ENTER YOUR CREDENTIALS' : 'IDENTITY VERIFICATION REQUIRED'}
          </p>
        </div>

        {/* 📝 FORM SECTION */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
          <div className="space-y-4">
            {/* Full Name sirf Signup mode mein dikhayen */}
            {!isLoginMode && (
              <input 
                className="w-full bg-black/60 border border-[#39FF14]/20 p-4 rounded-sm text-sm text-white outline-none 
                focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.1)] transition-all placeholder:text-gray-600" 
                placeholder="FULL NAME" 
                onChange={(e)=>setFormData({...formData, fullName: e.target.value})} 
                required 
              />
            )}
            
            <input 
              className="w-full bg-black/60 border border-[#39FF14]/20 p-4 rounded-sm text-sm text-white outline-none 
              focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.1)] transition-all placeholder:text-gray-600" 
              type="email" placeholder="EMAIL ADDRESS" 
              onChange={(e)=>setFormData({...formData, email: e.target.value})} 
              required 
            />
            
            <input 
              className="w-full bg-black/60 border border-[#39FF14]/20 p-4 rounded-sm text-sm text-white outline-none 
              focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.1)] transition-all placeholder:text-gray-600" 
              type="password" placeholder="PASSWORD" 
              onChange={(e)=>setFormData({...formData, password: e.target.value})} 
              required 
            />
          </div>

          {/* 🔘 ACTION BUTTON */}
          <button type="submit" className="relative group w-full py-5 bg-transparent border-2 border-[#39FF14] 
            text-[#39FF14] font-black uppercase tracking-[0.4em] text-xs overflow-hidden transition-all duration-500">
            <span className="relative z-10 group-hover:text-black">
              {isLoginMode ? 'AUTHORIZE ACCESS' : 'INITIALIZE PROFILE'}
            </span>
            <div className="absolute inset-0 bg-[#39FF14] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </button>

          {/* TOGGLE BETWEEN LOGIN & SIGNUP */}
          <p className="text-center text-[10px] text-gray-400 tracking-wider">
            {isLoginMode ? "NEW PILOT?" : "ALREADY REGISTERED?"} 
            <span 
              onClick={() => setIsLoginMode(!isLoginMode)}
              className="text-[#39FF14] cursor-pointer ml-2 hover:underline"
            >
              {isLoginMode ? "CREATE ACCOUNT" : "LOGIN NOW"}
            </span>
          </p>

          <button 
            type="button" 
            onClick={onClose}
            className="w-full text-[9px] text-gray-600 font-bold tracking-[0.5em] hover:text-white transition-colors"
          >
            TERMINATE CONNECTION
          </button>
        </form>

        {/* Tech Style Corners */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#39FF14]"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#39FF14]"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#39FF14]"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#39FF14]"></div>
      </div>
    </div>
  );
};

export default LoginModal;