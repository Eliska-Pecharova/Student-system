// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Get references to form elements
  const form = document.getElementById("upload-form") as HTMLFormElement;
  const fileInput = document.getElementById("file-input") as HTMLInputElement;
  const noteInput = document.getElementById("note") as HTMLTextAreaElement;
  const status = document.getElementById("upload-status") as HTMLDivElement;

  // Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent default form behavior (page reload)

    const file = fileInput.files?.[0]; // Get the selected file
    const note = noteInput.value.trim(); // Get the note text

    // If no file is selected, show a warning
    if (!file) {
      status.textContent = "Vyberte prosím soubor."; // "Please select a file."
      return;
    }

    // Simulate file submission (you can replace this with actual upload logic)
    status.textContent = `Soubor "${file.name}" byl odeslán s poznámkou: "${
      note || "bez poznámky"
    }"`;
    // "File was submitted with note: ..." or "without note"

    form.reset(); // Clear the form after submission
  });
});

// Simulate marking the task as submitted
function submitTask() {
  alert("Úkol byl označen jako odevzdaný."); // "Task has been marked as submitted."
}
