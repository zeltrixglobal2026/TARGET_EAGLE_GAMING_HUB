import React, { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const Settings = () => {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (auth.currentUser) {
        const docRef = doc(db, "users", auth.currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setName(docSnap.data().name || '');
          setBio(docSnap.data().bio || '');
        }
      }
    };
    loadData();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    try {
      await setDoc(doc(db, "users", auth.currentUser.uid), {
        name,
        bio,
        updatedAt: new Date()
      }, { merge: true });
      alert("CORE DATA SECURED");
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="p-10 bg-black/40 border border-[#39FF14]/20 rounded-xl max-w-md mx-auto mt-20">
      <h2 className="text-[#39FF14] font-black italic text-xl mb-6">PILOT CONFIG</h2>
      <input 
        type="text" 
        placeholder="PILOT NAME"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full bg-black border border-white/10 p-3 text-white mb-4 focus:border-[#39FF14] outline-none"
      />
      <textarea 
        placeholder="MISSION BIO"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        className="w-full bg-black border border-white/10 p-3 text-white mb-6 h-32 focus:border-[#39FF14] outline-none"
      />
      <button 
        onClick={handleSave}
        className="w-full bg-[#39FF14] text-black font-black py-3 tracking-widest hover:bg-white transition-all"
      >
        {loading ? "SAVING..." : "SAVE CORE DATA"}
      </button>
    </div>
  );
};

export default Settings;