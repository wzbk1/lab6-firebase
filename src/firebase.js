import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDltVQypwC-C5ApYxmpBDXwwWROETBKlu0",
  authDomain: "application2-e7b2f.firebaseapp.com",
  projectId: "application2-e7b2f",
  databaseURL: "https://application2-e7b2f-default-rtdb.europe-west1.firebasedatabase.app/",
  storageBucket: "application2-e7b2f.firebasestorage.app",
  messagingSenderId: "259864499939",
  appId: "1:259864499939:web:3369fcc34ccbb8893057d6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);