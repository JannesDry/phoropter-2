import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAQp51V7PZRK4U2AnxFAMlN5m2URUx_pdo",
  authDomain: "phoropter-2.firebaseapp.com",
  projectId: "phoropter-2",
  storageBucket: "phoropter-2.appspot.com",
  messagingSenderId: "451154256054",
  appId: "1:451154256054:web:2091079123e7145e640617",
  measurementId: "G-TJ0F49J6P3"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };