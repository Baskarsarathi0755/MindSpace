
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAC7pR_Orm9xbN5w5jXlFVSQqW40_cvqT0",
  authDomain: "mindspace-80de6.firebaseapp.com",
  projectId: "mindspace-80de6",
  storageBucket: "mindspace-80de6.firebasestorage.app",
  messagingSenderId: "743973833073",
  appId: "1:743973833073:web:8b78aff1e446d873a64ed0",
  measurementId: "G-430ZX4256C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);
