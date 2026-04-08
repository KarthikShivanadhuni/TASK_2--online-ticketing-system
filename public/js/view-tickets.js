// Check if the user is logged in
const viewUser = requireLogin();

if (viewUser) {
  document.getElementById(
    "ticketInfo"
  ).textContent = `Showing tickets created by ${viewUser.name}. Refresh anytime to pull the latest status updates.`;

  // Log out when the button is clicked
  document.getElementById("logoutButton").addEventListener("click", () => {
    logoutUser();
  });

  // Refresh the table when the refresh button is clicked
  document.getElementById("refreshButton").addEventListener("click", () => {
    loadTickets(document.getElementById("refreshButton"));
  });

  // Load tickets from the backend
  async function loadTickets(triggerButton = null) {
    const tableBody = document.getElementById("ticketTableBody");
    clearMessage("message");

    // Show a temporary loading message
    tableBody.innerHTML = `
      <tr>
        <td colspan="4" class="px-6 py-6 text-center text-slate-400">Loading tickets...</td>
      </tr>
    `;

    try {
      // Ask the backend for the logged-in user's tickets
      const tickets = await apiRequest(`/api/tickets?user_id=${viewUser.id}`, {
        button: triggerButton
      });

      if (tickets.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="4" class="px-6 py-6 text-center text-slate-400">No tickets found</td>
          </tr>
        `;
        return;
      }

      // Build rows for each ticket
      tableBody.innerHTML = tickets
        .map((ticket) => {
          const statusClass = getStatusBadgeClasses(ticket.status);

          return `
            <tr class="transition duration-300 hover:bg-white/5">
              <td class="px-6 py-5 font-medium text-white">${ticket.id}</td>
              <td class="px-6 py-5">${escapeHtml(ticket.subject)}</td>
              <td class="px-6 py-5 text-slate-300">${escapeHtml(ticket.description)}</td>
              <td class="px-6 py-5">
                <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass}">
                  ${escapeHtml(ticket.status)}
                </span>
              </td>
            </tr>
          `;
        })
        .join("");
    } catch (error) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="4" class="px-6 py-6 text-center text-slate-400">Could not load tickets</td>
        </tr>
      `;
      showMessage("message", error.message, "error");
    }
  }

  // Load tickets when the page opens
  loadTickets();
}
