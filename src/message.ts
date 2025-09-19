// Define the structure of a message exchanged between student and teacher
type Message = {
  sender: "student" | "teacher"; // Who sent the message
  teacher?: string; // Teacher's name (only for teacher messages)
  content: string; // Message content
  timestamp: string; // Time the message was sent
};

// List of teachers with subject, name, and email
const teachers = [
  {
    subject: "Čeština",
    name: "Mgr. Jana Nováková",
    email: "jana.novakova@skola.cz",
  },
  {
    subject: "Matematika",
    name: "Mgr. Petr Dvořák",
    email: "petr.dvorak@skola.cz",
  },
  {
    subject: "Angličtina",
    name: "Mgr. Kateřina Svobodová",
    email: "katerina.svobodova@skola.cz",
  },
  {
    subject: "Hudební výchova",
    name: "Mgr. Tomáš Král",
    email: "tomas.kral@skola.cz",
  },
  {
    subject: "Dějepis",
    name: "Mgr. Alena Skoupá",
    email: "alena.skoupa@skola.cz",
  },
  {
    subject: "Fyzika",
    name: "Ing. Tomáš Dějka",
    email: "tomas.dejka@skola.cz",
  },
  {
    subject: "Chemie",
    name: "Mgr. Pavla Kousavá",
    email: "pavla.kousava@skola.cz",
  },
  {
    subject: "Zeměpis",
    name: "Ing. Jana Seklová",
    email: "jana.seklova@skola.cz",
  },
  {
    subject: "Vlastivěda",
    name: "Bc. Eliška Krupská",
    email: "eliska.krupska@skola.cz",
  },
  {
    subject: "Přírodověda",
    name: "Mgr. Václav Eliáš",
    email: "vaclav.elias@skola.cz",
  },
];

// Array to store all messages
const messages: Message[] = [];

// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Get references to form, textarea, message history container, and notification badge
  const form = document.querySelector("#message-form") as HTMLFormElement;
  const textarea = document.querySelector(
    "#message-text"
  ) as HTMLTextAreaElement;
  const history = document.querySelector("#message-history") as HTMLDivElement;
  const notificationBadge = document.querySelector(
    "#notification-count"
  ) as HTMLElement;

  // Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent page reload

    const content = textarea.value.trim(); // Get message content
    if (!content) return; // Do nothing if message is empty

    const timestamp = new Date().toLocaleString(); // Get current time
    messages.push({ sender: "student", content, timestamp }); // Add student message

    // Simulate random teacher replies (30% chance per teacher)
    const repliedTeachers = teachers.filter(() => Math.random() < 0.3);
    repliedTeachers.forEach((teacher) => {
      messages.push({
        sender: "teacher",
        teacher: teacher.name,
        content: `Odpověď od učitele ${teacher.name}`, // Simulated reply
        timestamp: new Date().toLocaleString(),
      });
    });

    textarea.value = ""; // Clear textarea
    renderMessages(); // Update message history
    notificationBadge.textContent = repliedTeachers.length.toString(); // Show reply count
  });

  renderMessages(); // Initial render
});

// Render all messages in the message history container
function renderMessages() {
  const history = document.querySelector("#message-history") as HTMLDivElement;
  history.innerHTML = ""; // Clear previous messages

  messages.forEach((msg) => {
    const div = document.createElement("div");
    div.className =
      msg.sender === "student" ? "message student" : "message teacher";

    // Display sender name, message content, and timestamp
    div.innerHTML = `
      <strong>${msg.sender === "student" ? "Vy" : msg.teacher}</strong>: ${
      msg.content
    }
      <span class="timestamp">${msg.timestamp}</span>
    `;
    history.appendChild(div);
  });
}

// Open the popup form to send a message to a specific teacher
function openMessageForm(email: string) {
  const form = document.getElementById("teacher-message-form")!;
  const emailDisplay = document.getElementById("recipient-email")!;
  emailDisplay.textContent = `Komu: ${email}`; // Show recipient email
  form.classList.remove("hidden"); // Show the form
  form.setAttribute("data-email", email); // Store email for submission
}

// Close the popup form
function closeMessageForm() {
  const form = document.getElementById("teacher-message-form")!;
  form.classList.add("hidden"); // Hide the form
}

// Handle sending a message to a specific teacher
function sendTeacherMessage() {
  const form = document.getElementById("teacher-message-form")!;
  const email = form.getAttribute("data-email"); // Get recipient email
  const message = (
    document.getElementById("teacher-message-text") as HTMLTextAreaElement
  ).value;

  if (email && message.trim()) {
    console.log(`Zpráva odeslána učiteli ${email}: ${message}`); // Log the message
    alert("Zpráva byla odeslána."); // Show confirmation
    closeMessageForm(); // Hide the form
  }
}
