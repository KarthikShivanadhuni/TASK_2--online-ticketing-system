// Get the registration form
const registerForm = document.getElementById("registerForm");

// Run this code when the form is submitted
registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearMessage("message");

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const submitButton = registerForm.querySelector('button[type="submit"]');

  try {
    // Send the registration data to the backend
    const data = await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
      button: submitButton
    });

    showMessage("message", data.message, "success");
    registerForm.reset();

    // Move the user to the login page after a short delay
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  } catch (error) {
    showMessage("message", error.message, "error");
  }
});
