window.onload = function () {
    let theme = localStorage.getItem("theme");
    if (theme) {
        document.body.className = theme;
    } else {
        document.body.className = "light";
    }
};


function setTheme(mode) {
    document.body.className = mode;
    localStorage.setItem("theme", mode);
}


function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name.length < 3) {
        alert("Name must be at least 3 characters");
        return false;
    }

    if (!email.includes("@")) {
        alert("Invalid email");
        return false;
    }

    if (message.length < 10) {
        alert("Message must be at least 10 characters");
        return false;
    }

   
    localStorage.setItem("lastUser", name);

    alert("Message sent successfully!");
    return false;
}

