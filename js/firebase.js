import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsK868LeXjEaInYz2vfEtcBGUPoiefk34",
  authDomain: "campusnavigator-d3df5-cca7a.firebaseapp.com",
  projectId: "campusnavigator-d3df5-cca7a",
  storageBucket: "campusnavigator-d3df5-cca7a.firebasestorage.app",
  messagingSenderId: "265682783495",
  appId: "1:265682783495:web:a532d3ca7a8df7fbb4c9a2"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);