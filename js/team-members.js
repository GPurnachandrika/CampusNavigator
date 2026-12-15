import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const membersList = document.getElementById("membersList");

// Get team ID from URL
const params = new URLSearchParams(window.location.search);
const teamId = params.get("teamId");

async function loadMembers() {

    if (!teamId) {
        membersList.innerHTML = `
            <p>❌ No team selected.</p>
        `;
        return;
    }

    try {

        // Get selected team
        const teamRef = doc(db, "teams", teamId);
        const teamSnap = await getDoc(teamRef);

        if (!teamSnap.exists()) {
            membersList.innerHTML = `
                <p>❌ Team not found.</p>
            `;
            return;
        }

        const team = teamSnap.data();

        membersList.innerHTML = "";

        // -------------------------
        // TEAM LEADER
        // -------------------------

        if (team.leader) {

            const leaderCard = document.createElement("div");

            leaderCard.className = "card";

            leaderCard.innerHTML = `
                <h3>👑 Team Leader</h3>

                <p>
                    👤 <b>${team.leader.name}</b>
                </p>

                <p>
                    📧 <b>Email:</b>
                    ${team.leader.email}
                </p>

                <p>
                    🏆 <b>Team:</b>
                    ${team.teamName}
                </p>

                <p>
                    🟣 <b>Role:</b>
                    Team Leader
                </p>
            `;

            membersList.appendChild(leaderCard);
        }

        // -------------------------
        // APPROVED MEMBERS
        // -------------------------

        const snapshot = await getDocs(
            collection(db, "joinRequests")
        );

        let foundMembers = false;

        snapshot.forEach((requestDoc) => {

            const member = requestDoc.data();

            // Only approved members
            if (member.status !== "approved") {
                return;
            }

            // Only selected team
            if (member.teamId !== teamId) {
                return;
            }

            foundMembers = true;

            const memberCard = document.createElement("div");

            memberCard.className = "card";

            memberCard.innerHTML = `
                <h3>👤 ${member.studentName}</h3>

                <p>
                    📧 <b>Email:</b>
                    ${member.studentEmail}
                </p>

                <p>
                    🏆 <b>Team:</b>
                    ${member.teamName}
                </p>

                <p>
                    🟢 <b>Status:</b>
                    Approved Member
                </p>
            `;

            membersList.appendChild(memberCard);

        });

        // No members besides leader
        if (!foundMembers) {

            const message = document.createElement("p");

            message.innerHTML =
                "👥 No other approved members yet.";

            membersList.appendChild(message);
        }

    } catch (error) {

        console.error(
            "Error loading team members:",
            error
        );

        membersList.innerHTML = `
            <p>❌ Unable to load team members.</p>
        `;
    }
}

loadMembers();