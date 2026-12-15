import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const teamsList = document.getElementById("teamsList");
const searchInput = document.getElementById("searchInput");

let allTeams = [];


// Load teams from Firebase
async function loadTeams() {

    try {

        const snapshot = await getDocs(
            collection(db, "teams")
        );

        allTeams = [];

        snapshot.forEach((doc) => {

            const data = doc.data();

            // Show only teams that are still open
            if (
                data.status === "open" &&
                data.currentMembers < data.maxMembers
            ) {

                allTeams.push({
                    id: doc.id,
                    ...data
                });

            }

        });

        displayTeams(allTeams);

    } catch (error) {

        console.error("Error loading teams:", error);

        teamsList.innerHTML =
            "<p>❌ Unable to load teams.</p>";
    }
}


// Display teams
function displayTeams(teams) {

    teamsList.innerHTML = "";

    if (teams.length === 0) {

        teamsList.innerHTML =
            "<p>😔 No teams are currently available.</p>";

        return;
    }

    teams.forEach((team) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <h3>🏆 ${team.teamName}</h3>

            <p>
                📌 <b>Project:</b>
                ${team.projectName}
            </p>

            <p>
                💻 <b>Required Skills:</b>
                ${team.requiredSkills}
            </p>

            <p>
                👥 <b>Members:</b>
                ${team.currentMembers} / ${team.maxMembers}
            </p>

            <p>
                📝 <b>Description:</b>
                ${team.description}
            </p>

            <button class="join-btn">
                🤝 Request to Join
            </button>

        `;

        const joinButton =
            card.querySelector(".join-btn");

        joinButton.addEventListener("click", () => {

            requestToJoin(team);

        });

        teamsList.appendChild(card);

    });
}


// Request to join a team
async function requestToJoin(team) {

    const studentName =
        prompt("Enter your name:");

    if (!studentName) {
        return;
    }

    const studentEmail =
        prompt("Enter your college email:");

    if (!studentEmail) {
        return;
    }

    try {

        await addDoc(
            collection(db, "joinRequests"),
            {

                teamId: team.id,

                teamName: team.teamName,

                studentName: studentName,

                studentEmail: studentEmail,

                status: "pending",

                createdAt: new Date()

            }
        );

        alert(
            "✅ Join request sent successfully!"
        );

    } catch (error) {

        console.error(
            "Error sending request:",
            error
        );

        alert(
            "❌ Could not send join request."
        );
    }

}


// Search teams
searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const filteredTeams =
        allTeams.filter((team) => {

            return (

                team.teamName
                    .toLowerCase()
                    .includes(searchText)

                ||

                team.projectName
                    .toLowerCase()
                    .includes(searchText)

                ||

                team.requiredSkills
                    .toLowerCase()
                    .includes(searchText)

            );

        });

    displayTeams(filteredTeams);

});


loadTeams();