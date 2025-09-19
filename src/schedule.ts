// Define the structure of a school subject
type Subject = {
  name: string; // Subject name (e.g., "Čeština")
  hoursPerWeek: number; // Number of lessons per week
  days: string[]; // Allowed days for this subject
};

// Define a time slot in the schedule
type ScheduleEntry = {
  day: string; // Day of the week
  hour: string; // Hour of the day
};

// List of subjects with their weekly hours and allowed days
const subjects: Subject[] = [
  {
    name: "Čeština",
    hoursPerWeek: 4,
    days: ["Pondělí", "Středa", "Čtvrtek", "Pátek"],
  },
  {
    name: "Matematika",
    hoursPerWeek: 4,
    days: ["Pondělí", "Úterý", "Středa", "Pátek"],
  },
  { name: "Angličtina", hoursPerWeek: 3, days: ["Úterý", "Čtvrtek"] },
  {
    name: "Přírodověda",
    hoursPerWeek: 3,
    days: ["Pondělí", "Středa", "Pátek"],
  },
  { name: "Vlastivěda", hoursPerWeek: 2, days: ["Úterý", "Čtvrtek"] },
  { name: "Hudební výchova", hoursPerWeek: 2, days: ["Úterý", "Pátek"] },
  { name: "Dějepis", hoursPerWeek: 2, days: ["Úterý", "Čtvrtek"] },
  { name: "Fyzika", hoursPerWeek: 2, days: ["Pondělí", "Středa"] },
  { name: "Chemie", hoursPerWeek: 2, days: ["Středa", "Čtvrtek"] },
  { name: "Zeměpis", hoursPerWeek: 2, days: ["Pondělí", "Čtvrtek"] },
];

// List of school days
const days = ["Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek"];

// Full time range (7:00–20:00)
const hours = [
  "7:00",
  "8:00",
  "9:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

// Filter valid teaching hours (excluding lunch and early/late hours)
const validHours = hours.filter((h) => {
  const time = parseInt(h);
  return time >= 8 && time <= 17 && h !== "12:00";
});

// Initialize empty schedule structure: day → hour → subject
const scheduleData: Record<string, Record<string, string>> = Object.fromEntries(
  days.map((day) => [day, Object.fromEntries(hours.map((hour) => [hour, ""]))])
);

// Load schedule from localStorage if available, otherwise generate and save it
const savedSchedule = localStorage.getItem("scheduleData");
if (savedSchedule) {
  const parsed = JSON.parse(savedSchedule) as Record<
    string,
    Record<string, string>
  >;
  Object.assign(scheduleData, parsed);
} else {
  generateSchedule();
  localStorage.setItem("scheduleData", JSON.stringify(scheduleData));
}

// Generate schedule by assigning subjects to available time slots
function generateSchedule() {
  for (const subject of subjects) {
    let remaining = subject.hoursPerWeek;
    const availableSlots: ScheduleEntry[] = [];

    // Collect all valid slots for this subject based on allowed days
    for (const day of subject.days) {
      const daySchedule = scheduleData[day];
      if (!daySchedule) continue;

      for (const hour of validHours) {
        const prevHour = `${parseInt(hour) - 1}:00`;

        // Avoid placing the same subject in consecutive hours
        if (
          daySchedule[hour] === "" &&
          daySchedule[prevHour] !== subject.name
        ) {
          availableSlots.push({ day, hour });
        }
      }
    }

    // Shuffle available slots to randomize placement
    const shuffledSlots = availableSlots.sort(() => Math.random() - 0.5);

    // Assign subject to selected slots
    for (let i = 0; i < remaining && i < shuffledSlots.length; i++) {
      const slot = shuffledSlots[i];
      if (!slot) continue;

      const { day, hour } = slot;
      const daySchedule = scheduleData[day];
      if (!daySchedule || !(hour in daySchedule)) continue;

      daySchedule[hour] = subject.name;
    }
  }
}

// Render the schedule table in the HTML document
document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector(
    "#schedule tbody"
  ) as HTMLTableSectionElement | null;
  const tableHeaderRow = document.querySelector(
    "#schedule thead tr"
  ) as HTMLTableRowElement | null;

  // Create table header with time slots
  if (tableHeaderRow) {
    while (tableHeaderRow.firstChild) {
      tableHeaderRow.removeChild(tableHeaderRow.firstChild);
    }

    const emptyTh = document.createElement("th");
    emptyTh.textContent = ""; // First column for day labels
    tableHeaderRow.appendChild(emptyTh);

    hours.forEach((hour) => {
      const th = document.createElement("th");
      th.textContent = hour;
      tableHeaderRow.appendChild(th);
    });
  }

  // Create table rows for each day and fill in subjects
  if (tableBody) {
    for (const day of days) {
      const row = document.createElement("tr");

      const dayCell = document.createElement("td");
      dayCell.textContent = day;
      row.appendChild(dayCell);

      const daySchedule = scheduleData[day];
      for (const hour of hours) {
        const cell = document.createElement("td");
        const value = daySchedule?.[hour] ?? "";

        // Special styling for early hour
        if (hour === "7:00") {
          cell.textContent = "";
          cell.classList.add("prestart");
        }
        // Special styling for lunch hour
        else if (hour === "12:00") {
          cell.textContent = "🍽️ Oběd";
          cell.classList.add("break");
        }
        // Display subject name if assigned
        else if (value) {
          cell.textContent = value;
          cell.classList.add("subject");
        }
        // Empty cell otherwise
        else {
          cell.textContent = "";
        }

        row.appendChild(cell);
      }

      tableBody.appendChild(row);
    }
  }
});
