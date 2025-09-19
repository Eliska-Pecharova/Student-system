const form = document.getElementById("task-form") as HTMLFormElement;
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const subject = (document.getElementById("task-subject") as HTMLInputElement)
    .value;
  const desc = (document.getElementById("task-desc") as HTMLInputElement).value;
  const date = (document.getElementById("task-date") as HTMLInputElement).value;

  const task = { subject, desc, date };
  // Uložení nebo zobrazení
});
