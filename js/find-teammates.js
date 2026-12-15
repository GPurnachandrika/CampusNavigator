import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const profilesList = document.getElementById("profilesList");
const searchInput = document.getElementById("searchInput");

let allProfiles = [];

async function loadProfiles() {

    try {

        const snapshot = await getDocs(
            collection(db, "profiles")
        );

        allProfiles = [];

        snapshot.forEach((doc) => {

            allProfiles.push({
                id: doc.id,
                ...doc.data()
            });

        });

        displayProfiles(allProfiles);

    } catch (error) {

        console.error("Error loading profiles:", error);

        profilesList.innerHTML =
            "<p>❌ Unable to load student profiles.</p>";
    }
}


function displayProfiles(profiles) {

    profilesList.innerHTML = "";

    if (profiles.length === 0) {

        profilesList.innerHTML =
            "<p>😔 No students found.</p>";

        return;
    }

    profiles.forEach((profile) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>👤 ${profile.name}</h3>

            <p>
                📧 <b>Email:</b>
                ${profile.email}
            </p>

            <p>
                💻 <b>Skills:</b>
                ${profile.skills}
            </p>

            <p>
                🎯 <b>Looking for:</b>
                ${profile.lookingFor}
            </p>
        `;

        profilesList.appendChild(card);

    });
}


searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const filteredProfiles = allProfiles.filter(
        (profile) =>
            profile.skills
                .toLowerCase()
                .includes(searchText)
    );

    displayProfiles(filteredProfiles);

});


loadProfiles();