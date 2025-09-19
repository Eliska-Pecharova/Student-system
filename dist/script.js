const form = document.getElementById("task-form");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const subject = document.getElementById("task-subject")
        .value;
    const desc = document.getElementById("task-desc").value;
    const date = document.getElementById("task-date").value;
    const task = { subject, desc, date };
    // Uložení nebo zobrazení
});
//# sourceMappingURL=script.js.map