import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDDf5CUoK3c9WitXKvcjswWL127982p44I",
  authDomain: "unittest-c439d.firebaseapp.com",
  projectId: "unittest-c439d",
  storageBucket: "unittest-c439d.firebasestorage.app",
  messagingSenderId: "693756598784",
  appId: "1:693756598784:web:c342ae1cf95d208c3896e5",
  measurementId: "G-0XVSBGJVVJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
