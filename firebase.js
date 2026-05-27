import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "AIzaSyCvIvJLQyEa6rJA-T00cSoSCk6VHTundDc",

  authDomain: "mermeladas-milo.firebaseapp.com",

  projectId: "mermeladas-milo",

  storageBucket: "mermeladas-milo.firebasestorage.app",

  messagingSenderId: "910852861417",

  appId: "1:910852861417:web:4f081ffe65c5f67c79af78"

};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db, collection, addDoc };