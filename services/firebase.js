import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const config = {
  apiKey: "AIzaSyB5RPo_3JdQ5RUw8_dbT1b69kQ_pKiZ1Xc",
  authDomain: "coretrade-aa8b9.firebaseapp.com",
  projectId: "coretrade-aa8b9",
  storageBucket: "coretrade-aa8b9.appspot.com",
  messagingSenderId: "408332426722",
  appId: "1:408332426722:web:1ed223ba2781927759adbb"
};

const app = initializeApp(config);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth();
