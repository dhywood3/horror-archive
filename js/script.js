const feedbackForm =
document.getElementById("feedbackForm");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const genre =
            document.getElementById("genre").value;

        const movie =
            document.getElementById("movie").value.trim();

        const message =
            document.getElementById("message");

        if (name === "") {

            alert("Please enter your name.");

            return;
        }

        if (!email.includes("@")) {

            alert("Please enter a valid email.");

            return;
        }

        if (genre === "") {

            alert("Please select a genre.");

            return;
        }

        if (movie === "") {

            alert("Please enter your favorite horror movie.");

            return;
        }

        message.textContent =
            "Thank you for your feedback, " +
            name +
            "!";

        feedbackForm.reset();

    });

}