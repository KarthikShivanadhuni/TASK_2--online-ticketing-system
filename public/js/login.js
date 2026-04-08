// If the user is already logged in, open the dashboard directly
if (getUser()) {
  window.location.href = "dashboard.html";
}

const loginForm = document.getElementById("loginForm");

// Run this code when the login form is submitted
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearMessage("message");

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const submitButton = loginForm.querySelector('button[type="submit"]');

  try {
    // Send login data to the backend
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      button: submitButton
    });

    // Save the user so other pages know who is logged in
    saveUser(data.user);
    showMessage("message", data.message, "success");

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  } catch (error) {
    showMessage("message", error.message, "error");
  }
});
