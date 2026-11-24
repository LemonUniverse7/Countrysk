// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: "countryskapi.firebaseapp.com",
  projectId: "countryskapi",
  storageBucket: "countryskapi.firebasestorage.app",
  messagingSenderId: "228319746394",
  appId: "1:228319746394:web:1957a04c3e9257f909fb63",
  measurementId: "G-GYZ7LWXNTR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);