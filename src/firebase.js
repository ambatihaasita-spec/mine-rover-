
import { initializeApp } from "firebase/app";

import {
  initializeAuth,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAQim8px5ioCTob0g5OrnVfl_Y_P6l_0Ts",
  authDomain: "mine-rover.firebaseapp.com",
  projectId: "mine-rover",
  storageBucket: "mine-rover.firebasestorage.app",
  messagingSenderId: "771002615754",
  appId: "1:771002615754:web:ae2ed91c7d7ed14d29b133"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: browserLocalPersistence,
  popupRedirectResolver: browserPopupRedirectResolver
});

export const authReady = Promise.resolve(auth);

export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});
