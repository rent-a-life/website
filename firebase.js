
  // Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBBDDzvOqefNZhiRxNmGMKQD9QbiJo-JyE",
    authDomain: "rent-a-life-v2.firebaseapp.com",
    projectId: "rent-a-life-v2",
    storageBucket: "rent-a-life-v2.firebasestorage.app",
    messagingSenderId: "148685792992",
    appId: "1:148685792992:web:e103160a75e3d9f1529285",
};

  // Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
