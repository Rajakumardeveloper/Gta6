const screens = [...document.querySelectorAll(".screen")];
const showScreen = (id) => {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
};

document.getElementById("enterBtn").addEventListener("click", () => showScreen("register"));
document.getElementById("backBtn").addEventListener("click", () => showScreen("home"));
document.getElementById("againBtn").addEventListener("click", () => {
  document.getElementById("playerForm").reset();
  showScreen("home");
});

const form = document.getElementById("playerForm");
const messages = [
  "Verifying player profile...",
  "Checking Vice City access...",
  "Preparing your arrival...",
  "Loading palm trees and bad decisions...",
  "Almost there. Don't get too excited..."
];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const name = document.getElementById("playerName").value.trim();
  const age = Number(document.getElementById("playerAge").value);
  if (!name || !Number.isInteger(age) || age < 1 || age > 120) return;

  // The details are used only in memory on this page. Nothing is uploaded or stored.
  document.getElementById("welcomeName").textContent = name.toUpperCase().slice(0, 32);
  showScreen("loading");

  const duration = 7000 + Math.floor(Math.random() * 3001);
  const start = performance.now();
  const bar = document.getElementById("progressBar");
  const percent = document.getElementById("progressText");
  const status = document.getElementById("loadingStatus");
  const message = document.getElementById("loadingMessage");
  let messageIndex = -1;

  function tick(now) {
    const elapsed = now - start;
    const ratio = Math.min(elapsed / duration, 1);
    // Ease the progress slightly so the final reveal has a little suspense.
    const progress = Math.floor((1 - Math.pow(1 - ratio, 1.8)) * 100);
    bar.style.width = progress + "%";
    percent.textContent = progress + "%";
    status.textContent = progress < 35 ? "INITIALIZING" : progress < 75 ? "CONNECTING" : "FINALIZING";

    const nextMessage = Math.min(messages.length - 1, Math.floor(ratio * messages.length));
    if (nextMessage !== messageIndex) {
      messageIndex = nextMessage;
      message.textContent = messages[messageIndex];
    }

    if (ratio < 1) {
      requestAnimationFrame(tick);
    } else {
      percent.textContent = "100%";
      status.textContent = "COMPLETE";
      setTimeout(() => showScreen("reveal"), 350);
    }
  }
  requestAnimationFrame(tick);
});
