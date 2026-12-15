import { db } from "./firebase.js";
import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const lostItems = document.getElementById("lostItems");
const searchInput = document.getElementById("searchInput");

const allBtn = document.getElementById("allBtn");
const lostBtn = document.getElementById("lostBtn");
const foundBtn = document.getElementById("foundBtn");

// Admin information
const adminInfo = {
    admin_name: "Mahesh Kumar",
    admin_number: "9784567899"
};

// Display admin information
document.getElementById("adminName").innerText =
    `👤 ${adminInfo.admin_name}`;

document.getElementById("adminNumber").innerText =
    `📞 ${adminInfo.admin_number}`;

// Current filter
let currentFilter = "All";

// Load items
async function loadItems(searchText = "", filter = "All") {

    const snap = await getDocs(collection(db, "lost"));

    lostItems.innerHTML = "";

    snap.forEach((docSnap) => {

        const data = docSnap.data();

        // -------------------------
        // SEARCH FILTER
        // -------------------------
        const itemName = (data.name || "").toLowerCase();
        const search = searchText.toLowerCase();

        if (search && !itemName.includes(search)) {
            return;
        }

        // -------------------------
        // LOST / FOUND FILTER
        // -------------------------

        const status = (data.status || "").toLowerCase();

        if (filter === "Lost" && status !== "lost") {
            return;
        }

        if (filter === "Found" && status !== "found") {
            return;
        }

        // -------------------------
        // CREATE CARD
        // -------------------------

        const li = document.createElement("li");

        li.className = "card";

        let badge;

        if (status === "found") {

            badge = `
                <span class="status-found">
                    🟢 FOUND
                </span>
            `;

        } else {

            badge = `
                <span class="status-lost">
                    🔴 LOST
                </span>
            `;
        }

        li.innerHTML = `
            <h3>${data.name}</h3>

            <p>${data.desc}</p>

            <p>
                👤 <b>Reported By:</b>
                ${data.reporterName}
            </p>

            <p>
                📞 <b>Contact:</b>
                ${data.reporterPhone}
            </p>

            <p>
                🏫 <b>Admin:</b>
                ${data.admin_name}
                (${data.admin_number})
            </p>

            <br>

            ${badge}

            <div class="media"></div>
        `;

        // -------------------------
        // IMAGE
        // -------------------------

        const mediaDiv = li.querySelector(".media");

        if (data.img) {

            const img = document.createElement("img");

            img.src = data.img;

            img.alt = data.name;

            img.style.maxWidth = "100%";
            img.style.borderRadius = "10px";
            img.style.marginTop = "15px";

            img.onerror = () => {

                mediaDiv.innerHTML = `
                    <br>
                    <a href="${data.img}" target="_blank">
                        🔗 Open Image
                    </a>
                `;
            };

            mediaDiv.appendChild(img);
        }

        lostItems.appendChild(li);

    });

}

// -------------------------
// INITIAL LOAD
// -------------------------

loadItems();


// -------------------------
// SEARCH
// -------------------------

searchInput.addEventListener("input", () => {

    loadItems(
        searchInput.value,
        currentFilter
    );

});


// -------------------------
// ALL BUTTON
// -------------------------

allBtn.addEventListener("click", () => {

    currentFilter = "All";

    loadItems(
        searchInput.value,
        currentFilter
    );

});


// -------------------------
// LOST BUTTON
// -------------------------

lostBtn.addEventListener("click", () => {

    currentFilter = "Lost";

    loadItems(
        searchInput.value,
        currentFilter
    );

});


// -------------------------
// FOUND BUTTON
// -------------------------

foundBtn.addEventListener("click", () => {

    currentFilter = "Found";

    loadItems(
        searchInput.value,
        currentFilter
    );

});