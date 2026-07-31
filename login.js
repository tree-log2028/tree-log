import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword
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

const auth = getAuth(app);


const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const loginButton = document.getElementById("loginBtn");

const status = document.getElementById("status");


loginButton.addEventListener("click", login);


document.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        login();

    }

});


async function login(){

    const email = emailInput.value.trim();

    const password = passwordInput.value;


    if(email === "" || password === ""){

        status.style.color = "red";

        status.textContent =
            "Please enter your email and password.";

        return;

    }


    status.style.color = "#555";

    status.textContent = "Logging in...";

    loginButton.disabled = true;


    try{

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );


        status.style.color = "green";

        status.textContent =
            "✅ Login successful!";


        setTimeout(function(){

            window.location.href = "admin.html";

        }, 700);


    }

    catch(error){

        console.error(error);

        status.style.color = "red";

        if(error.code === "auth/invalid-credential"){

            status.textContent =
                "❌ Incorrect email or password.";

        }

        else if(error.code === "auth/user-not-found"){

            status.textContent =
                "❌ No account found with this email.";

        }

        else if(error.code === "auth/wrong-password"){

            status.textContent =
                "❌ Incorrect password.";

        }

        else{

            status.textContent =
                "❌ " + error.message;

        }

        loginButton.disabled = false;

    }

}
