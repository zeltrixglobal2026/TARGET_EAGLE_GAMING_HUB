
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ⚠️ SECURITY NOTE: API Key frontend par public hoti hai. 
// Asli hifazat Firestore Rules se hogi jo niche diye gaye hain.
const firebaseConfig = {
  apiKey: "enter your id here",
  authDomain: "enter your auth domain here",
  projectId: "enter your project id name here",
  storageBucket: "zeltrix-arena.firebasestorage.app",
  messagingSenderId: "enter your messaging sender id here",
  appId: "enter your app id here"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;