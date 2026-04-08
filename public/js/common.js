// If your frontend and backend are on the same server, leave this empty.
// If the backend is hosted somewhere else, add the full backend URL here.
const API_BASE_URL = "";

// Save the logged-in user in localStorage so other pages can use it.
function saveUser(user) {
  localStorage.setItem("ticketUser", JSON.stringify(user));
}

// Read the saved user from localStorage.
function getUser() {
  const user = localStorage.getItem("ticketUser");
  return user ? JSON.parse(user) : null;
}

// Remove the user and send them back to the login page.
function logoutUser() {
  localStorage.removeItem("ticketUser");
  window.location.href = "login.html";
}

// Make sure a user is logged in before viewing protected pages.
function requireLogin() {
  const user = getUser();

  if (!user) {
    window.location.href = "login.html";
    return null;
  }

  return user;
}

// Show success or error messages in a reusable way.
function showMessage(elementId, message, type) {
  const messageBox = document.getElementById(elementId);

  if (!messageBox) {
    return;
  }

  const baseClasses = "mt-5 rounded-2xl border px-4 py-3 text-sm";
  const successClasses = "border-emerald-400/20 bg-emerald-400/10 text-emerald-200";
  const errorClasses = "border-rose-400/20 bg-rose-400/10 text-rose-200";

  messageBox.textContent = message;
  messageBox.className = `${baseClasses} ${type === "success" ? successClasses : errorClasses}`;
}

// Hide the message box when it is no longer needed.
function clearMessage(elementId) {
  const messageBox = document.getElementById(elementId);

  if (!messageBox) {
    return;
  }

  messageBox.textContent = "";
  messageBox.className = "hidden";
}

// Show or hide the loading overlay and update the clicked button text.
function setLoading(isLoading, button) {
  const loadingOverlay = document.getElementById("loadingOverlay");

  if (loadingOverlay) {
    if (isLoading) {
      loadingOverlay.classList.remove("hidden");
      loadingOverlay.classList.add("flex");
    } else {
      loadingOverlay.classList.add("hidden");
      loadingOverlay.classList.remove("flex");
    }
  }

  if (!button) {
    return;
  }

  if (isLoading) {
    button.dataset.originalHtml = button.innerHTML;
    button.disabled = true;
    button.classList.add("opacity-70", "cursor-not-allowed");

    if (button.dataset.loadingText) {
      button.innerHTML = `
        <span class="inline-flex items-center gap-3">
          <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
          ${button.dataset.loadingText}
        </span>
      `;
    }
  } else {
    button.disabled = false;
    button.classList.remove("opacity-70", "cursor-not-allowed");

    if (button.dataset.originalHtml) {
      button.innerHTML = button.dataset.originalHtml;
    }
  }
}

// Convert special characters into safe text before showing them inside HTML.
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Return Tailwind classes for the ticket status badge.
function getStatusBadgeClasses(status) {
  if (status === "Open") {
    return "bg-yellow-400/15 text-yellow-200 border border-yellow-400/20";
  }

  if (status === "In Progress") {
    return "bg-blue-400/15 text-blue-200 border border-blue-400/20";
  }

  if (status === "Closed") {
    return "bg-emerald-400/15 text-emerald-200 border border-emerald-400/20";
  }

  return "bg-white/10 text-slate-200 border border-white/10";
}

// Reusable helper for fetch requests.
async function apiRequest(endpoint, options = {}) {
  const {
    button = null,
    showLoader = true,
    headers = {},
    ...fetchOptions
  } = options;

  if (showLoader) {
    setLoading(true, button);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...headers
      },
      ...fetchOptions
    });

    const data = await response.json().catch(() => {
      return { message: "Could not read server response" };
    });

    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  } finally {
    if (showLoader) {
      setLoading(false, button);
    }
  }
}
