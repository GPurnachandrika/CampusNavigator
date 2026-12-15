import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const requestsList = document.getElementById("requestsList");

async function loadRequests() {

    try {

        const snapshot = await getDocs(
            collection(db, "joinRequests")
        );

        requestsList.innerHTML = "";

        let foundRequest = false;

        snapshot.forEach((requestDoc) => {

            const request = requestDoc.data();

            if (request.status !== "pending") {
                return;
            }

            foundRequest = true;

            const card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <h3>👤 ${request.studentName}</h3>

                <p>
                    📧 <b>Email:</b>
                    ${request.studentEmail}
                </p>

                <p>
                    🏆 <b>Team:</b>
                    ${request.teamName}
                </p>

                <p>
                    🟡 <b>Status:</b> Pending
                </p>

                <button class="approve-btn">
                    ✅ Approve
                </button>

                <button class="reject-btn">
                    ❌ Reject
                </button>
            `;

            card.querySelector(".approve-btn")
                .addEventListener("click", () => {
                    approveRequest(
                        requestDoc.id,
                        request
                    );
                });

            card.querySelector(".reject-btn")
                .addEventListener("click", () => {
                    rejectRequest(requestDoc.id);
                });

            requestsList.appendChild(card);

        });

        if (!foundRequest) {
            requestsList.innerHTML = `
                <p>📭 No pending join requests.</p>
            `;
        }

    } catch (error) {

        console.error("Error loading requests:", error);

        requestsList.innerHTML = `
            <p>❌ Unable to load requests.</p>
        `;
    }
}


// APPROVE REQUEST
async function approveRequest(requestId, request) {

    try {

        // Get all teams
        const teamsSnapshot = await getDocs(
            collection(db, "teams")
        );

        let teamDoc = null;
        let teamData = null;

        teamsSnapshot.forEach((team) => {

            const data = team.data();

            if (team.id === request.teamId) {
                teamDoc = team;
                teamData = data;
            }

        });

        if (!teamDoc || !teamData) {

            alert("❌ Team not found.");
            return;
        }


        // Check if team is already full
        if (
            teamData.currentMembers >=
            teamData.maxMembers
        ) {

            alert(
                "❌ This team is already full."
            );

            return;
        }


        // Increase member count
        const newMemberCount =
            teamData.currentMembers + 1;


        // Update team
        await updateDoc(
            doc(db, "teams", request.teamId),
            {
                currentMembers: newMemberCount
            }
        );


        // Update request
        await updateDoc(
            doc(db, "joinRequests", requestId),
            {
                status: "approved"
            }
        );


        alert(
            "✅ Student approved and added to the team!"
        );

        loadRequests();

    } catch (error) {

        console.error(
            "Error approving request:",
            error
        );

        alert(
            "❌ Could not approve request."
        );
    }
}


// REJECT REQUEST
async function rejectRequest(requestId) {

    try {

        await updateDoc(
            doc(db, "joinRequests", requestId),
            {
                status: "rejected"
            }
        );

        alert(
            "❌ Join request rejected."
        );

        loadRequests();

    } catch (error) {

        console.error(
            "Error rejecting request:",
            error
        );

        alert(
            "❌ Could not reject request."
        );
    }
}


loadRequests();