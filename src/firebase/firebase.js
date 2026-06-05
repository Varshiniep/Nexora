import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAOceexEx582sdcAtxwA-g2RuBPPBb7S_g",
  authDomain: "nexora-67fb9.firebaseapp.com",
  projectId: "nexora-67fb9",
  storageBucket: "nexora-67fb9.firebasestorage.app",
  messagingSenderId: "419658933462",
  appId: "1:419658933462:web:ccaa21503e2e56fbdbd577",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;