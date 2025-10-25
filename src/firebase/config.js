import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCv1ZiecfHfHSiA4rbYCVKJ7LGa21CkDK4",
  authDomain: "gamehub-16137.firebaseapp.com",
  projectId: "gamehub-16137",
  storageBucket: "gamehub-16137.firebasestorage.app",
  messagingSenderId: "875240962947",
  appId: "1:875240962947:web:175c657cce18eb4b0f14b6",
  measurementId: "G-KE6NXCENXR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);