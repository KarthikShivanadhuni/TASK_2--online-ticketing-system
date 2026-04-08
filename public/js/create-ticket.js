// Check if the user is logged in
const ticketUser = requireLogin();

if (ticketUser) {
  document.getElementById(
    "userInfo"
  ).textContent = `Signed in as ${ticketUser.name} (${ticketUser.email}). Fill out the form below to create a new support ticket.`;

  // Log out when the button is clicked
  document.getElementById("logoutButton").addEventListener("click", () => {
    logoutUser();
  });

  const ticketForm = document.getElementById("ticketForm");

  // Run this code when the ticket form is submitted
  ticketForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage("message");

    const subject = document.getElementById("subject").value.trim();
    const description = document.getElementById("description").value.trim();
    const submitButton = ticketForm.querySelector('button[type="submit"]');

    try {
      // Send the new ticket data to the backend
      const data = await apiRequest("/api/tickets", {
        method: "POST",
        body: JSON.stringify({
          user_id: ticketUser.id,
          subject,
          description
        }),
        button: submitButton
      });

      showMessage("message", `${data.message}. Ticket ID: ${data.ticketId}`, "success");
      ticketForm.reset();
    } catch (error) {
      showMessage("message", error.message, "error");
    }
  });
}
