
// Student Login Function
function login(event) {
    event.preventDefault();

    let username = document.getElementById("user").value;
    let password = document.getElementById("pass").value;

    if (username !== "" && password !== "") {

        localStorage.setItem("studentName", username);

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    } else {
        alert("Please enter username and password");
    }
}
