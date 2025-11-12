// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4TLhf-or0ud94c8B72oS6GlKCbHR9Xx4",
  authDomain: "hearttalk-a5720.firebaseapp.com",
  projectId: "hearttalk-a5720",
  storageBucket: "hearttalk-a5720.firebasestorage.app",
  messagingSenderId: "449550654381",
  appId: "1:449550654381:web:b51ab215cc6371ffa79f24"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);