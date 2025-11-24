import { initializeApp } from "firebase/app"; // Modern app import
import { getAuth } from 'firebase/auth';     // Modern Auth import
import { getFirestore } from "firebase/firestore"; // Modern Firestore impor
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0Vymq5tjo5HsNd21QamtO1r0hT0cOgbI",
  authDomain: "e-clone-3dd7a.firebaseapp.com",
  projectId: "e-clone-3dd7a",
  storageBucket: "e-clone-3dd7a.firebasestorage.app",
  messagingSenderId: "443890004016",
  appId: "1:443890004016:web:42210a5b2c6f244b88fdf5"
};

// Initialize Firebase
// Initialize Firebase
const app = initializeApp(firebaseConfig); // Use initializeApp instead of firebase.initializeApp

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app); // Use getFirestore instead of app.firestore()


