import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCtWr48lmIdezyN1UacwyWce7v-98YGmh8",
  authDomain: "netflix-gpt-5ad4a.firebaseapp.com",
  projectId: "netflix-gpt-5ad4a",
  storageBucket: "netflix-gpt-5ad4a.firebasestorage.app",
  messagingSenderId: "518252589496",
  appId: "1:518252589496:web:1ff56d5ae04a1aeb81df4d",
  measurementId: "G-X08ZCLFJKB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();