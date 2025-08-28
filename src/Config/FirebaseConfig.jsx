import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAwP-7dLg7JpZVzIRQ8XZp1He4OV6qBVPs",
  authDomain: "mini-hackathon-85cbd.firebaseapp.com",
  projectId: "mini-hackathon-85cbd",
  storageBucket: "mini-hackathon-85cbd.firebasestorage.app",
  messagingSenderId: "110649907012",
  appId: "1:110649907012:web:897ffd584ff8c2b375a911"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export const db = getFirestore(app);
export { auth };