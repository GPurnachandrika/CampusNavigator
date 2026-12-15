import { db } from "./firebase.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("teamForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const teamName =
        document.getElementById("teamName").value.trim();

    const projectName =
        document.getElementById("projectName").value.trim();

    const requiredSkills =
        document.getElementById("requiredSkills").value.trim();

    const maxMembers =
        Number(document.getElementById("maxMembers").value);

    const description =
        document.getElementById("description").value.trim();


    if (
        !teamName ||
        !projectName ||
        !requiredSkills ||
        !maxMembers ||
        !description
    ) {

        message.innerText =
            "❌ Please fill in all fields.";

        message.style.color = "#ef4444";

        return;
    }


    // Get team leader details
    const leaderName =
        prompt("Enter Team Leader Name:");

    if (!leaderName) {
        return;
    }


    const leaderEmail =
        prompt("Enter Team Leader College Email:");

    if (!leaderEmail) {
        return;
    }


    try {

        await addDoc(
            collection(db, "teams"),
            {

                teamName: teamName,

                projectName: projectName,

                requiredSkills: requiredSkills,

                maxMembers: maxMembers,

                currentMembers: 1,

                description: description,

                status: "open",

                leader: {
                    name: leaderName,
                    email: leaderEmail,
                    role: "Team Leader"
                },

                createdAt: new Date()

            }
        );


        message.innerText =
            "✅ Team created successfully! You are the Team Leader.";

        message.style.color = "#22c55e";

        form.reset();


    } catch (error) {

        console.error(
            "Error creating team:",
            error
        );

        message.innerText =
            "❌ Could not create team.";

        message.style.color = "#ef4444";
    }

});