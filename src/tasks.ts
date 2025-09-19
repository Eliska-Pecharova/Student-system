// Define the structure of a task
interface Task {
  id: number; // Unique task ID
  subject: string; // Subject name (e.g., "Math")
  description: string; // Task description
  deadline: string; // Deadline date/time
  completed: boolean; // Completion status
}

// Get references to the form and task list elements
const form = document.getElementById("task-form") as HTMLFormElement;
const list = document.getElementById("task-list") as HTMLUListElement;

// Load tasks from localStorage or initialize an empty array
let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");

// Render all tasks on page load
renderTasks();

// Handle form submission to add a new task
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page reload

  // Get input values from the form
  const subject = (document.getElementById("subject") as HTMLInputElement)
    .value;
  const description = (
    document.getElementById("description") as HTMLInputElement
  ).value;
  const deadline = (document.getElementById("deadline") as HTMLInputElement)
    .value;

  // Create a new task object
  const newTask: Task = {
    id: Date.now(), // Use timestamp as unique ID
    subject,
    description,
    deadline,
    completed: false,
  };

  // Add the new task to the list
  tasks.push(newTask);
  saveTasks(); // Save to localStorage
  renderTasks(); // Re-render the task list
  form.reset(); // Clear the form
});

// Render all tasks in the task list
function renderTasks() {
  list.innerHTML = ""; // Clear existing content

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : ""; // Add class if completed

    // Create task content and action buttons
    li.innerHTML = `
      <div>
        <strong>${task.subject}</strong>: ${task.description} <em>(do ${task.deadline})</em>
      </div>
      <div class="actions">
        <button onclick="toggleComplete(${task.id})">☑️</button>
        <button onclick="deleteTask(${task.id})">❌</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Toggle the completion status of a task
function toggleComplete(id: number) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// Delete a task by ID
function deleteTask(id: number) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// Save the current task list to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Expose functions globally so they can be used in inline onclick handlers
(window as any).toggleComplete = toggleComplete;
(window as any).deleteTask = deleteTask;

interface Test {
  id: number;
  subject: string;
  description: string;
  date: string;
}

const tests: Test[] = JSON.parse(localStorage.getItem("tests") || "[]");
const testForm = document.getElementById("test-form") as HTMLFormElement;
const testList = document.getElementById("test-list") as HTMLUListElement;

testForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const subject = (document.getElementById("test-subject") as HTMLInputElement)
    .value;
  const description = (
    document.getElementById("test-description") as HTMLInputElement
  ).value;
  const date = (document.getElementById("test-date") as HTMLInputElement).value;

  const newTest: Test = {
    id: Date.now(),
    subject,
    description,
    date,
  };

  tests.push(newTest);
  localStorage.setItem("tests", JSON.stringify(tests));
  renderTests();
  testForm.reset();
});

function renderTests() {
  testList.innerHTML = "";
  tests.forEach((test) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${test.subject}</strong>: ${test.description} <em>(dne ${test.date})</em>`;
    testList.appendChild(li);
  });
}

renderTests();
