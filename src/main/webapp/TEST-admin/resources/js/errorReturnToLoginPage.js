function formatErrorMessage(xhr) {

    if (xhr.status === 0) {
        return ('Not connected.\nPlease verify your network connection.');
    } else if (xhr.status == 404) {
        return ('The requested page not found. [404]');
    } else if (xhr.status == 500) {
        return ('Internal Server Error [500].');
    } else if (xhr.status === 200) {
        return window.top.location.href = "/radar/j_spring_security_logout";
    } else {
        return ('Uncaught Error.\n' + xhr.responseText);
    }
}