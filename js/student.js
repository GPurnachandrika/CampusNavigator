import { auth } from "./firebase.js";
import { onAuthStateChanged } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { db } from "./firebase.js";
import { doc, getDoc } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists() || snap.data().role !== "student") {
    alert("Access denied");
    window.location.href = "login.html";
  }
});

document.getElementById("mapBtn").onclick = () => {
  window.location.href = "index.html";
};

document.getElementById("lostBtn").onclick = () => {
  window.location.href = "lost.html";
};
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        const confirmLogout =
            confirm("Are you sure you want to logout?");

        if (!confirmLogout) {
            return;
        }

        // Remove saved login information
        localStorage.removeItem("userEmail");

        // Go back to login page
        window.location.href = "login.html";
    });
}