/* Cosmetic access gate for the dashboard demo. No real auth or billing — this
   only stores a flag in localStorage so the dashboard knows it was "unlocked". */

const UNLOCK_KEY = "aitc-unlocked";

document.addEventListener("DOMContentLoaded", () => {
  renderIcons(document);

  // If a visitor already unlocked the demo in this browser, skip straight through.
  if (localStorage.getItem(UNLOCK_KEY) === "true") {
    window.location.replace("./dashboard.html");
    return;
  }

  const form = document.getElementById("unlockForm");
  const input = document.getElementById("accessCode");
  const error = document.getElementById("unlockError");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = input.value.trim();
    if (!code) {
      error.textContent = "Enter an access code or email to continue.";
      return;
    }
    unlock();
  });

  document.querySelectorAll("[data-start-trial]").forEach((btn) => {
    btn.addEventListener("click", () => unlock());
  });
});

function unlock() {
  localStorage.setItem(UNLOCK_KEY, "true");
  showToast("Access granted — loading your dashboard…");
  setTimeout(() => window.location.assign("./dashboard.html"), 500);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}
