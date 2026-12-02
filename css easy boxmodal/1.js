const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Change menu icon
    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

});

// Close menu after clicking any navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


/* TYPED ANIMATION */

if (typeof Typed !== "undefined") {

    var typed = new Typed("#element", {

        strings: [
            "Web Developer",
            "Graphic Designer",
            "Frontend Developer",
            "Web Designer"
        ],

        typeSpeed: 60,
        backSpeed: 40,
        loop: true

    });

} else {

    document.getElementById("element").textContent = "Web Developer";

}


/* FEEDBACK FORM */

const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let rating = document.getElementById("rating").value;

    let feedback = document.getElementById("feedback").value.trim();

    let message = document.getElementById("message");


    // Check empty fields

    if (name === "" || email === "" ||
        rating === "" || feedback === "") {

        message.textContent = "Please fill all fields!";

        message.style.color = "red";

        return;
    }


    // Show success message

    message.textContent = "Thank you, " + name +
                          "! Your feedback is appreciated.";

    message.style.color = "#4ade80";


    // Reset form

    feedbackForm.reset();

});