export function getTokenAuth() {
    var token = localStorage.getItem("token");
    var authheader = "";
    if ((token != "") && (token != null)) {
        authheader = 'Bearer ' + token;
    }
    return authheader;
}