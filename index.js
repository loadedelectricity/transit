function formatTime(date, includeSeconds = false) {
  let hours = date.getHours(); // 0–23
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours === 0 ? 12 : hours; // fix: 0 → 12

  const pad = (n) => n.toString().padStart(2, "0");

  return includeSeconds
    ? `${hours}:${pad(minutes)}:${pad(seconds)} ${ampm}`
    : `${hours}:${pad(minutes)} ${ampm}`;
}

function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent =
    formatTime(now, true);
}

updateClock();
setInterval(updateClock, 1000);

function formatExpiry() {
  const now = new Date();

  // move to the next day
  const expiry = new Date(now);
  expiry.setDate(now.getDate() + 1);
  expiry.setHours(2, 0, 0, 0); // 2:00 AM

  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  const month = months[expiry.getMonth()];
  const day = expiry.getDate();
  const year = expiry.getFullYear();

  document.getElementById("expiry").textContent =
    `Expires ${month} ${day}, ${year} at ${formatTime(expiry)}`;
}

formatExpiry();
