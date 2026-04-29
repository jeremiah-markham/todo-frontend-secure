function login() {
    var username = document.getElementById("username-field").value;
    var password = document.getElementById("password-field").value;

    if (!username) {
        displayError("Username required");
        return;
    }

    if (!password) {
        displayError("Password required");
        return;
    }

    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {
            var token = JSON.parse(this.responseText).token;
            localStorage.setItem("token", token);
            window.location.replace("index.html");
        }
    };

    xhttp.open(
        "POST",
        "/todoapi/users/login",
        true
    );
    xhttp.withCredentials = true;
    xhttp.setRequestHeader("Authorization", "Basic " + btoa(username + ":" + password));
    xhttp.send();
}

function displayError(message) {
    console.log(message);

    document.getElementById("error-message").innerHTML = message;
}