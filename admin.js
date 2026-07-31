import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
    getFirestore,
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";


const firebaseConfig = {

    apiKey: "AIzaSyDFEq_HYqVpfiR7YnqRUVb9t068KoxroTs",

    authDomain: "treelog-f78e6.firebaseapp.com",

    projectId: "treelog-f78e6",

    storageBucket: "treelog-f78e6.firebasestorage.app",

    messagingSenderId: "318050483954",

    appId: "1:318050483954:web:938319d78b3d527664da6b",

    measurementId: "G-WVD8X3JFRF"

};


const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);


const status = document.getElementById("status");


onAuthStateChanged(auth, function(user){

    if(!user){

        window.location.href = "login.html";

    }

});


document
    .getElementById("saveBtn")
    .addEventListener("click", saveTree);


async function saveTree(){

    const treeID =
        document.getElementById("treeID")
        .value
        .trim()
        .toUpperCase();

    const commonName =
        document.getElementById("commonName")
        .value
        .trim();

    const scientificName =
        document.getElementById("scientificName")
        .value
        .trim();

    const age =
        document.getElementById("age")
        .value
        .trim();

    const location =
        document.getElementById("location")
        .value
        .trim();


    if(treeID === ""){

        status.style.color = "red";

        status.textContent =
            "Please enter a Tree ID.";

        return;

    }


    status.style.color = "#555";

    status.textContent = "Saving tree...";


    try{

        await setDoc(
            doc(db, "trees", treeID),
            {
                treeID: treeID,
                "Common Name": commonName,
                "Scientific Name": scientificName,
                "Age": age,
                "Location": location,
                updatedAt: new Date().toISOString()
            },
            {
                merge: true
            }
        );


        status.style.color = "green";

        status.textContent =
            "✅ Tree saved successfully!";


        document.getElementById("treeID").value = "";

        document.getElementById("commonName").value = "";

        document.getElementById("scientificName").value = "";

        document.getElementById("age").value = "";

        document.getElementById("location").value = "";


    }

    catch(error){

        console.error(error);

        status.style.color = "red";

        status.textContent =
            "❌ " + error.message;

    }

}
