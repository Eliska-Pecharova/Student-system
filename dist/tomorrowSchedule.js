import { scheduleData, days, validHours } from "./schedule";
// České názvy dnů v týdnu (včetně víkendu)
const dayNames = [
    "Neděle",
    "Pondělí",
    "Úterý",
    "Středa",
    "Čtvrtek",
    "Pátek",
    "Sobota",
];
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("tomorrow-schedule");
    if (!container)
        return;
    const today = new Date();
    const tomorrowIndex = (today.getDay() + 1) % 7;
    const tomorrowName = dayNames[tomorrowIndex];
    // Pokud zítřek není školní den, zobraz zprávu
    if (!days.includes(tomorrowName)) {
        container.innerHTML = `<p>Zítra (${tomorrowName}) není školní den.</p>`;
        return;
    }
    const daySchedule = scheduleData[tomorrowName];
    const subjects = validHours
        .map((hour) => {
        const subject = daySchedule?.[hour];
        return subject ? `<li><strong>${hour}</strong> – ${subject}</li>` : "";
    })
        .filter(Boolean)
        .join("");
    container.innerHTML = `
    <h2>📅 Rozvrh na ${tomorrowName}</h2>
    <ul>${subjects || "<li>Žádné hodiny</li>"}</ul>
  `;
});
//# sourceMappingURL=tomorrowSchedule.js.map