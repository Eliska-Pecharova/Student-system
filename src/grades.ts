// Define the structure for a subject and its grades
type SubjectGrades = {
  name: string; // Name of the subject (e.g., "Matematika")
  grades: number[]; // Array of numeric grades
};

// List of subjects with their respective grades
const subjects: SubjectGrades[] = [
  { name: "Čeština", grades: [1, 2, 1] },
  { name: "Matematika", grades: [2, 3, 3, 2, 3] },
  { name: "Angličtina", grades: [2, 2, 3] },
  { name: "Přírodověda", grades: [2, 3] },
  { name: "Vlastivěda", grades: [2, 1, 2, 3] },
  { name: "Dějepis", grades: [3, 3] },
  { name: "Zeměpis", grades: [2, 3, 3] },
  { name: "Fyzika", grades: [2, 2, 3] },
  { name: "Chemie", grades: [3, 2, 3] },
  { name: "Hudební výchova", grades: [1, 2, 1] },
];

// Get reference to the table body element where rows will be inserted
const tableBody = document.getElementById("grades-body");

// If the table body exists, populate it with subject data
if (tableBody) {
  subjects.forEach((subject) => {
    const row = document.createElement("tr");

    // Calculate the average grade for the subject
    const average =
      subject.grades.reduce((sum, grade) => sum + grade, 0) /
      subject.grades.length;

    // Create a table row with subject name, list of grades, and average
    row.innerHTML = `
      <td>${subject.name}</td>
      <td>${subject.grades.join(", ")}</td>
      <td>${average.toFixed(2)}</td>
    `;

    // Append the row to the table
    tableBody.appendChild(row);
  });
}
