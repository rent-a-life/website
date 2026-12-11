import { auth, getBalance, changeBalance, addRental } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

let uid = null;
const label = document.getElementById("userBalance");
label.textContent = "loading...";

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "sign_in2.html";
    return;
  }
  if (!user.emailVerified) { window.location.href = "verify.html"; return; }
  uid = user.uid;
  try {
    label.textContent = "$" + (await getBalance(uid));
  } catch (err) {
    label.textContent = "ERR: " + (err.code || err.message);
  }

});

window.spendFromBalance = async function (amount) {
  if (!uid) return false;
  try {
    const current = await getBalance(uid);
    if (amount > current) {
      alert("Insufficient balance!");
      return false;
    }
    await changeBalance(uid, -amount);
    label.textContent = "$" + (current - amount);
    return true;
  } catch (err) {
    alert("Payment error: " + (err.code || err.message));
    return false;
  }
};

// listing.html calls logRental(listing, start, end, cost)
// the other pages call logRental(title, image, description, start, end, cost)
window.logRental = function (a, b, c, d, e, f) {
  const fmt = (x) => x.format("DD/MM/YYYY");
  const rental = typeof a === "object"
    ? { title: a.title, image: a.image, description: a.description, start: fmt(b), end: fmt(c), cost: d }
    : { title: a, image: b, description: c, start: fmt(d), end: fmt(e), cost: f };
  addRental(uid, rental).catch(err => alert("Could not save rental: " + (err.code || err.message)));
};