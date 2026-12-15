import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const roleDisplay = document.getElementById("userRole");

async function loadUserRole() {

    try {

        // Get saved email from localStorage
        const email = localStorage.getItem("userEmail");

        if (!email) {

            roleDisplay.innerText =
                "👤 Student";

            return;
        }

        const snapshot =
            await getDocs(collection(db, "users"));

        let userRole = "student";

        snapshot.forEach((userDoc) => {

            const user = userDoc.data();

            if (user.email === email) {
                userRole = user.role || "student";
            }

        });

        if (userRole === "admin") {

            roleDisplay.innerText =
                "🛡️ Admin";

        } else if (userRole === "leader") {

            roleDisplay.innerText =
                "👑 Team Leader";

        } else {

            roleDisplay.innerText =
                "👤 Student";
        }

    } catch (error) {

        console.error(
            "Error loading user role:",
            error
        );

        roleDisplay.innerText =
            "👤 Student";
    }
}

loadUserRole();