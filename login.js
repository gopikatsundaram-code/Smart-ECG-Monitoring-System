function login() {

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "doctor" && pass === "1234") {

        window.location.href = "dashboard.html";

    }
    else {

        document.getElementById("message").innerHTML =
        "❌ Invalid Username or Password";

    }

}