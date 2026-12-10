
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAfJ8xG5Lbqz7ICFO_kWqqoEMF39IJe_0Y",
  authDomain: "quick-loan-c0e2d.firebaseapp.com",
  projectId: "quick-loan-c0e2d",
  storageBucket: "quick-loan-c0e2d.firebasestorage.app",
  messagingSenderId: "204262817688",
  appId: "1:204262817688:web:6bdd7350840601591735ed"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
  app,
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
};
