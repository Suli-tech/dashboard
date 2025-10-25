// --- greeting + clock ---
function updateGreeting() {
  const hour = new Date().getHours();
  let greeting;
  if (hour < 12) greeting = "Good morning";
  else if (hour < 18) greeting = "Good afternoon";
  else greeting = "Good evening";
  document.getElementById("greeting").textContent = `${greeting}, user`;
}

function updateTime() {
  const now = new Date();
  document.getElementById("datetime").textContent = now.toLocaleString();
}

setInterval(updateTime, 1000);
updateGreeting();
updateTime();

// --- notes with localStorage ---
const notesArea = document.getElementById("notes");
const savedNotes = localStorage.getItem("dashboardNotes");
if (savedNotes) notesArea.value = savedNotes;

notesArea.addEventListener("input", () => {
  localStorage.setItem("dashboardNotes", notesArea.value);
});

// --- weather with Open-Meteo ---
function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weathercode`;
  fetch(url)
    .then(res => res.json())
    .then(data => {
      const temp = data.current.temperature_2m;
      const code = data.current.weathercode;
      const desc = weatherDescription(code);
      document.getElementById("weather").textContent = `${desc}, ${temp}°C`;
    })
    .catch(() => {
      document.getElementById("weather").textContent = "Weather unavailable";
    });
}

function weatherDescription(code) {
  const map = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    61: "Light rain",
    71: "Light snow",
    80: "Rain showers",
    95: "Thunderstorm"
  };
  return map[code] || "Unknown";
}

if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    pos => getWeather(pos.coords.latitude, pos.coords.longitude),
    () => document.getElementById("weather").textContent = "Location blocked"
  );
} else {
  document.getElementById("weather").textContent = "Geolocation not supported";
}// --- daily quote ---
fetch("https://api.quotable.io/random")
  .then(res => res.json())
  .then(data => {
    document.getElementById("quote").textContent = `"${data.content}" — ${data.author}`;
  })
  .catch(() => {
    document.getElementById("quote").textContent = "“Stay curious.” — Unknown";
  });

// --- system info ---
async function updateSystem() {
  let batteryText = "";
  if (navigator.getBattery) {
    const battery = await navigator.getBattery();
    const level = Math.round(battery.level * 100);
    const charging = battery.charging ? "⚡ Charging" : "🔋";
    batteryText = `${charging} ${level}%`;
  } else {
    batteryText = "Battery info unavailable";
  }

  const online = navigator.onLine ? "🟢 Online" : "🔴 Offline";
  document.getElementById("systeminfo").textContent = `${batteryText} • ${online}`;
}
updateSystem();
setInterval(updateSystem, 10000);
window.addEventListener("online", updateSystem);
window.addEventListener("offline", updateSystem);