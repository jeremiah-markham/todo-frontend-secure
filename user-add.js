function createUser() {
    var name = document.getElementById("name-field").value;
    var surname = document.getElementById("surname-field").value;
    var username = document.getElementById("username-field").value;
    var password = document.getElementById("password-field").value;

    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 201) {
            var myObj = JSON.parse(this.responseText);
            localStorage.setItem("token", myObj.token);
            window.location.replace("index.html");
        }
    };


    xhttp.open(
        "POST",
        "/todoapi/users/",
        true
    );

    var userdata = {
        firstName: name,
        lastName: surname,
        username: username,
        password: password
    };

    xhttp.setRequestHeader("Content-type", "application/json");
    xhttp.send(JSON.stringify(userdata));
}