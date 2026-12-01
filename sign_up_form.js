 // Get HTML elements
        let username = document.getElementById("username");
        let message = document.getElementById("message");
        let submitBtn = document.getElementById("submitBtn");


        // Keyup event
        username.addEventListener("keyup", function() {

            let value = username.value;

            // Rule 1: Check username length
            if (value.length < 5) {

                message.textContent = "Username must be at least 5 characters.";

                message.classList.add("error");
                message.classList.remove("success");

                submitBtn.disabled = true;

            }

            // Rule 2: Check valid characters
            else if (!/^[a-zA-Z0-9]+$/.test(value)) {

                message.textContent = "Username can only contain letters and numbers.";

                message.classList.add("error");
                message.classList.remove("success");

                submitBtn.disabled = true;

            }

            // Success
            else {

                message.textContent = "Username is valid!";

                message.classList.add("success");
                message.classList.remove("error");

                submitBtn.disabled = false;

            }

        });


        // Prevent actual form submission
        document.getElementById("myForm").addEventListener("submit", function(event) {

            event.preventDefault();

            alert("Username submitted successfully!");

        });