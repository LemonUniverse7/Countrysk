// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: "countryskapi.firebaseapp.com",
  projectId: "countryskapi",
  storageBucket: "countryskapi.firebasestorage.app",
  messagingSenderId: "228319746394",
  appId: "1:228319746394:web:1957a04c3e9257f909fb63",
  measurementId: "G-GYZ7LWXNTR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);