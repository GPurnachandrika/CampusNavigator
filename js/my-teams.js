import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const container = document.getElementById("teamsContainer");
const searchInput = document.getElementById("teamSearch");
const statusFilter = document.getElementById("teamStatus");

let allTeams = [];


// Load teams from Firebase
async function loadTeams() {

    try {

        const snapshot = await getDocs(
            collection(db, "teams")
        );

        allTeams = [];

        snapshot.forEach((teamDoc) => {

            allTeams.push({
                id: teamDoc.id,
                ...teamDoc.data()
            });

        });

        displayTeams(allTeams);

    } catch (error) {

        console.error(
            "Error loading teams:",
            error
        );

        container.innerHTML = `
            <p>❌ Unable to load teams.</p>
        `;
    }
}


// Display teams
function displayTeams(teams) {

    container.innerHTML = "";

    if (teams.length === 0) {

        container.innerHTML = `
            <p>😔 No teams found.</p>
        `;

        return;
    }


    teams.forEach((team) => {

        const card = document.createElement("div");

        card.className = "card";

        const isFull =
            team.currentMembers >= team.maxMembers;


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

            <p>
                ${
                    isFull
                    ? "🔴 Team Full"
                    : "🟢 Looking for Members"
                }
            </p>

            <button class="members-btn">
                👥 View Members
            </button>

        `;


        card
            .querySelector(".members-btn")
            .addEventListener("click", () => {

                window.location.href =
                    `team-members.html?teamId=${team.id}`;

            });


        container.appendChild(card);

    });
}


// Filter teams
function filterTeams() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();

    const status =
        statusFilter.value;


    const filteredTeams =
        allTeams.filter((team) => {

            const searchMatch =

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
                    .includes(searchText);


            const isFull =
                team.currentMembers >=
                team.maxMembers;


            let statusMatch = true;


            if (status === "open") {

                statusMatch = !isFull;

            }


            if (status === "full") {

                statusMatch = isFull;

            }


            return searchMatch && statusMatch;

        });


    displayTeams(filteredTeams);
}


// Search when typing
searchInput.addEventListener(
    "input",
    filterTeams
);


// Filter when selecting
statusFilter.addEventListener(
    "change",
    filterTeams
);


// Start
loadTeams();