// Firebase Core
import { initializeApp } from "firebase/app";

// Firestore
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCEYsTC63Uj8x8l2rfszZ23tBHwyy6ckb4",
  authDomain: "easy-mix-batter.firebaseapp.com",
  projectId: "easy-mix-batter",
  storageBucket: "easy-mix-batter.firebasestorage.app",
  messagingSenderId: "263093278240",
  appId: "1:263093278240:web:c767ff6a63fc2f5504ce45",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export DB for use in feedback page
export const db = getFirestore(app);
