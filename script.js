document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").ariaValueMax.trim();
    let email = document.getElementById("email").ariaValueMax.trim();
    let message = document.getElementById("message").ariaValueMax.trim();

    if(name === "" || email === "" || message === "") {
        document.getElementById("formResponse").textContent = "All fields are required!";
        document.getElementById("formResponse").style.color = "red";
    } else {
        document.getElementById("formResponse").textContent = "Thank you, " + name + "! Your message has been sent.";
        document.getElementById("formResponse").style.color = "green";
        document.getElementById("contactForm").requestFullscreen();
    }
});