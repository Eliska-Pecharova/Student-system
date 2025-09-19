// Define the structure of a school subject
interface Subject {
  name: string; // Subject name (e.g., "Čeština")
  hoursPerWeek: number; // Number of lessons per week
  days: string[]; // Allowed teaching days
}

// List of subjects with weekly hours and allowed days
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
  { name: "Angličtina", hoursPerWeek: 2, days: ["Úterý", "Čtvrtek"] },
  {
    name: "Přírodověda",
    hoursPerWeek: 3,
    days: ["Pondělí", "Středa", "Pátek"],
  },
  { name: "Vlastivěda", hoursPerWeek: 2, days: ["Úterý", "Čtvrtek"] },
  { name: "Dějepis", hoursPerWeek: 2, days: ["Středa", "Pátek"] },
  { name: "Zeměpis", hoursPerWeek: 2, days: ["Pondělí", "Čtvrtek"] },
  { name: "Fyzika", hoursPerWeek: 2, days: ["Úterý", "Pátek"] },
  { name: "Chemie", hoursPerWeek: 2, days: ["Středa", "Čtvrtek"] },
  { name: "Hudební výchova", hoursPerWeek: 2, days: ["Úterý", "Pátek"] },
];

// Total number of school weeks in the academic year
const WEEKS_IN_SCHOOL_YEAR = 38;

// Wait until the DOM is fully loaded
window.addEventListener("DOMContentLoaded", () => {
  // Get reference to the table element where subjects will be displayed
  const table = document.getElementById(
    "subject-table"
  ) as HTMLTableSectionElement | null;

  // If the table is not found, log an error and stop execution
  if (!table) {
    console.error("Element #subject-table nebyl nalezen."); // "Element #subject-table not found."
    return;
  }

  // Loop through each subject and create a table row
  subjects.forEach((subject) => {
    const totalHours = subject.hoursPerWeek * WEEKS_IN_SCHOOL_YEAR; // Calculate total hours per year
    const row = document.createElement("tr");

    // Fill the row with subject data
    row.innerHTML = `
      <td>${subject.name}</td>
      <td>${subject.hoursPerWeek}</td>
      <td>${totalHours}</td>
      <td>${subject.days.join(", ")}</td>
    `;

    // Append the row to the table
    table.appendChild(row);
  });
});
