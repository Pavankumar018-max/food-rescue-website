

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBWvpOLrtYx6TC2SHrACj5vZtyozsw3VPk",
  authDomain: "food-rescue-1913f.firebaseapp.com",
  projectId: "food-rescue-1913f",
  storageBucket: "food-rescue-1913f.firebasestorage.app",
  messagingSenderId: "132230206950",
  appId: "1:132230206950:web:47eeaca2de251d93c2f227"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export {
  db,
  auth,
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};