import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC57No5a_NmjOe4_qVrik6ZIRcxSMEsIyg",
  authDomain: "fire-auth-85cf1.firebaseapp.com",
  projectId: "fire-auth-85cf1",
  storageBucket: "fire-auth-85cf1.firebasestorage.app",
  messagingSenderId: "763060654681",
  appId: "1:763060654681:web:33906268270b618d7dd748",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();