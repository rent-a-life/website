import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, increment }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBBDDzvOqefNZhiRxNmGMKQD9QbiJo-JyE",
  authDomain: "rent-a-life-v2.firebaseapp.com",
  projectId: "rent-a-life-v2",
  storageBucket: "rent-a-life-v2.firebasestorage.app",
  messagingSenderId: "148685792992",
  appId: "1:148685792992:web:e103160a75e3d9f1529285"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Returns the balance. New accounts (and old ones with no record) start at 50.
export async function getBalance(uid) {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  if (snap.exists() && typeof snap.data().balance === "number") return snap.data().balance;
  await setDoc(ref, { balance: 50 }, { merge: true });
  return 50;
}

// Use a negative number to spend, positive to add.
export async function changeBalance(uid, amount) {
  await updateDoc(doc(db, "users", uid), { balance: increment(amount) });
}