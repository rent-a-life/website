import { initializeAppCheck, ReCaptchaEnterpriseProvider }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, deleteDoc, increment,
         collection, addDoc, getDocs, query, where, orderBy, serverTimestamp }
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
initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider("6LdFu0QuAAAAAPbYNIBVylT6YxTmRrFFg04GYgR0"),
  isTokenAutoRefreshEnabled: true
});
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
export async function addRental(uid, rental) {
  await addDoc(collection(db, "users", uid, "rentals"), {
    ...rental,
    createdAt: serverTimestamp()
  });
}

export async function getRentals(uid) {
  const q = query(collection(db, "users", uid, "rentals"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function addListing(listing) {
  const ref = await addDoc(collection(db, "listings"), {
    ...listing,
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export async function getListings() {
  const q = query(collection(db, "listings"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getMyListings(uid) {
  const q = query(collection(db, "listings"), where("ownerId", "==", uid));
  const snap = await getDocs(q);
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}

export async function getListing(id) {
  const snap = await getDoc(doc(db, "listings", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function removeListing(id) {
  await deleteDoc(doc(db, "listings", id));
}