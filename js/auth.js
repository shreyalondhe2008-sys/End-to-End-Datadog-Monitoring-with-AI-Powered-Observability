// ===============================
// Datadog Monitoring Portal
// auth.js
// ===============================

// Login Function
function login(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "") {
        alert("Please enter your Email.");
        return;
    }

    if (password === "") {
        alert("Please enter your Password.");
        return;
    }

    // Demo Credentials
    const validEmail = "admin@datadog.com";
    const validPassword = "admin123";

    if (email === validEmail && password === validPassword) {

        alert("Login Successful!");

        // Redirect to Dashboard
        window.location.href = "core portal.html";

    } else {

        alert("Invalid Email or Password!");

        document.getElementById("password").value = "";
        document.getElementById("password").focus();

    }

}


// Forgot Password
function forgotPassword() {

    alert("Please contact the Administrator to reset your password.");

}


// Show / Hide Password
function togglePassword() {

    const password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }

}


// Clear Form
function clearForm() {

    document.getElementById("email").value = "";
    document.getElementById("password").value = "";

}