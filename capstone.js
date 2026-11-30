document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let rating = document.getElementById("rating").value;
    let feedback = document.getElementById("feedback").value;

    if (name == "" || email == "" || rating == "" || feedback == "") {
        showMessage("Please fill all fields!", "red");
    }
    else {
        showMessage("Thank you for your feedback!", "green");

        document.getElementById("feedbackForm").reset();
    }

});

function showMessage(text, color) {

    let message = document.getElementById("message");

    message.innerHTML = text;
    message.style.color = color;

}


  var typed = new Typed("#element", {
        strings: ["web developer", "Graphic designer", "Web designer"],
        typeSpeed: 50,
      });

      