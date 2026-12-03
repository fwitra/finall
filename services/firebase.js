import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const config = {
  apiKey: "AIzaSyAclfrRJ3KbrQbhgfS-jxzWDmHFdKE8p4w",
  authDomain: "fliex-cbb13.firebaseapp.com",
  projectId: "fliex-cbb13",
  storageBucket: "fliex-cbb13.firebasestorage.app",
  messagingSenderId: "961720078132",
  appId: "1:961720078132:web:b8decb2df3991df78d1f61"
};

const app = initializeApp(config);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth();
