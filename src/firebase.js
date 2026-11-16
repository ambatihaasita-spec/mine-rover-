
import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCGxmiXhBkoARLdNYISH_OHky2FwN-bTxE",
  authDomain: "mine-rover.firebaseapp.com",
  projectId: "mine-rover",
  storageBucket: "mine-rover.firebasestorage.app",
  messagingSenderId: "771002615754",
  appId: "1:771002615754:web:ae2ed91c7d7ed14d29b133"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// Keep authentication persistent across page redirects
export const authReady = setPersistence(
  auth,
  browserLocalPersistence
);

// Google provider
export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});
