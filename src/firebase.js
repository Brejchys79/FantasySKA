import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBuBAVKjFZDJ8SMm9jcD2tpXd-Iguyr4qM",
  authDomain: "fantasyska-7612b.firebaseapp.com",
  projectId: "fantasyska-7612b",
  storageBucket: "fantasyska-7612b.firebasestorage.app",
  messagingSenderId: "322028523751",
  appId: "1:322028523751:web:114790e8435aa60c1d9242"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;