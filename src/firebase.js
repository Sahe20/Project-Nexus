import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAUcs_2Av8ANoq5Ty8XF1XIUeogvy8Esjk",
  authDomain: "pekin-market.firebaseapp.com",
  projectId: "pekin-market",
  storageBucket: "pekin-market.firebasestorage.app",
  messagingSenderId: "1024449128718",
  appId: "1:1024449128718:web:6ea0d58ae2980169f6cf5f",
  measurementId: "G-EMJQ2BBBBP"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
