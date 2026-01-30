// Initialize EmailJS with your public key
emailjs.init("JwiKGJ_ns2QoKrf6d");

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    status.textContent = "Sending...";

    emailjs.sendForm(
        "service_ne2x0n8",
        "template_cbrfrk3",
        this
    )
    .then(() => {
        status.textContent = "Message sent successfully!";
        form.reset();
    })
    .catch((error) => {
        status.textContent = "Failed to send. Try again.";
        console.error(error);
    });
});
