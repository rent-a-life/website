import { auth, getBalance, changeBalance } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

let uid = null;
const label = document.getElementById("userBalance");

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "sign_in2.html";
    return;
  }
  uid = user.uid;
  label.textContent = "$" + (await getBalance(uid));
});

window.spendFromBalance = async function (amount) {
  if (!uid) return false;
  const current = await getBalance(uid);
  if (amount > current) {
    alert("Insufficient balance!");
    return false;
  }
  await changeBalance(uid, -amount);
  label.textContent = "$" + (current - amount);
  return true;
};