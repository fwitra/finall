import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const config = {
  apiKey: "AIzaSyD_LcIK4tVAaYBoUX5O7KIPvI3RwSqDHD4",
  authDomain: "aurea-7e3c1.firebaseapp.com",
  projectId: "aurea-7e3c1",
  storageBucket: "aurea-7e3c1.firebasestorage.app",
  messagingSenderId: "383165718547",
  appId: "1:383165718547:web:bf005f4c8e1c3b15f75fe6"
};

const app = initializeApp(config);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth();
