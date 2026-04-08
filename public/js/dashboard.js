// Check if the user is logged in
const dashboardUser = requireLogin();

if (dashboardUser) {
  // Show the user's name on the page
  document.getElementById(
    "welcomeText"
  ).textContent = `Welcome back, ${dashboardUser.name}. Your workspace is ready for new tickets and status tracking.`;

  // Log out when the button is clicked
  document.getElementById("logoutButton").addEventListener("click", () => {
    logoutUser();
  });
}
