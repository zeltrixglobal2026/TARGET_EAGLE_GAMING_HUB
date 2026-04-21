import React, { useState } from 'react';
import { auth, db } from './firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendEmailVerification 
} from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
npm run dev

const AuthPortal = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        // --- LOGIN LOGIC ---
        const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
        if (!userCredential.user.emailVerified) {
          alert("Pehle apna email verify karein! Check your inbox.");
          await auth.signOut();
        } else {
          alert("Login Successful!");
        }
      } else {
        // --- SIGNUP LOGIC ---
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        await sendEmailVerification(userCredential.user);
        
        // Firestore mein profile save karna
        await setDoc(doc(db, "users", userCredential.user.uid), {
          username: data.name,
          email: data.email,
          createdAt: new Date()
        });
        
        alert("Verification link bhej diya gaya hai. Verify kar ke login karein.");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#010809] flex items-center justify-center font-sans">
      <div className="w-full max-w-md p-8 border border-[#39FF14]/20 bg-black/40 backdrop-blur-md rounded-lg shadow-2xl">
        <h2 className="text-3xl font-black text-white text-center mb-6 italic tracking-tighter">
          ZELTRIX <span className="text-[#39FF14]">{isLogin ? 'LOGIN' : 'SIGNUP'}</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" placeholder="FULL NAME" required
              className="w-full bg-black border border-[#39FF14]/30 p-3 text-white focus:border-[#39FF14] outline-none"
              onChange={(e) => setData({...data, name: e.target.value})}
            />
          )}
          <input 
            type="email" placeholder="EMAIL ADDRESS" required
            className="w-full bg-black border border-[#39FF14]/30 p-3 text-white focus:border-[#39FF14] outline-none"
            onChange={(e) => setData({...data, email: e.target.value})}
          />
          <input 
            type="password" placeholder="PASSWORD" required
            className="w-full bg-black border border-[#39FF14]/30 p-3 text-white focus:border-[#39FF14] outline-none"
            onChange={(e) => setData({...data, password: e.target.value})}
          />
          
          <button 
            type="submit" disabled={loading}
            className="w-full py-3 bg-[#39FF14] text-black font-bold uppercase tracking-widest hover:bg-white transition-all"
          >
            {loading ? 'PROCESSING...' : (isLogin ? 'ACCESS CORE' : 'INITIALIZE PROFILE')}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          {isLogin ? "New here?" : "Already have an account?"}
          <span 
            className="text-[#39FF14] cursor-pointer ml-2 underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Create Account" : "Login Now"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthPortal;