
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");
const submitButton = registerForm.querySelector(".submit-btn");

// SHOW / HIDE PASSWORD
document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function () {
        const target = document.getElementById(this.dataset.target);

        if (target.type === "password") {
            target.type = "text";
            this.textContent = "Hide";
        } else {
            target.type = "password";
            this.textContent = "Show";
        }
    });
});

// REGISTER ACCOUNT
registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        message.style.color = "red";
        message.textContent =
            "Your password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Your passwords do not match.";
        return;
    }

    if (!document.getElementById("terms").checked) {
        message.style.color = "red";
        message.textContent = "Please agree to the registration terms.";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "CREATING ACCOUNT...";
    message.textContent = "";

    try {
        const response = await fetch("http://localhost:3000/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullname,
                email,
                username,
                password,
                confirmPassword
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed.");
        }

        message.style.color = "green";
        message.textContent =
            "Registration successful! You can now log in.";

        registerForm.reset();

    } catch (error) {
        message.style.color = "red";
        message.textContent =
            error.message || "Unable to connect to the school server.";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "CREATE ACCOUNT →";
    }
});
