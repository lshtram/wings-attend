// Simulated Data
const students = [
  { id: 1, first: "Sarah", last: "J.", img: "1" },
  { id: 2, first: "Michael", last: "R.", img: "11" },
  { id: 3, first: "Liam", last: "T.", img: "12" },
  { id: 4, first: "Chloe", last: "B.", img: "5" },
  { id: 5, first: "Mia", last: "L.", img: "9" },
  { id: 6, first: "Noah", last: "P.", img: "15" },
  { id: 7, first: "Emily", last: "D.", img: "20" },
  { id: 8, first: "James", last: "W.", img: "33" },
  { id: 9, first: "Olivia", last: "C.", img: "23" },
  { id: 10, first: "David", last: "K.", img: "55" },
];

let unmarkedStudents = [...students];
let markedStudents = [];

const app = {
  // --- Login & Nav Logic ---
  login: function () {
    document.getElementById("view-login").classList.add("hidden");
    document.getElementById("main-app").classList.remove("hidden");
  },

  logout: function () {
    document.getElementById("main-app").classList.add("hidden");
    document.getElementById("view-login").classList.remove("hidden");
    this.switchTab("tab-home");
  },

  switchTab: function (tabId) {
    // Hide all tabs
    document
      .querySelectorAll(".tab-content")
      .forEach((el) => el.classList.add("hidden"));
    document
      .querySelectorAll(".tab-content")
      .forEach((el) => el.classList.remove("active"));

    // Show target tab
    const target = document.getElementById(tabId);
    target.classList.remove("hidden");
    setTimeout(() => target.classList.add("active"), 10); // trick for animation

    // Update nav UI
    document
      .querySelectorAll(".nav-item")
      .forEach((el) => el.classList.remove("active"));
    document
      .querySelector(`.nav-item[data-target="${tabId}"]`)
      .classList.add("active");
  },

  // --- Attendance Flow Logic ---
  openAttendanceFlow: function (courseName, time, count) {
    // Reset state for demo
    unmarkedStudents = [...students];
    markedStudents = [];
    this.renderAttendanceUI();

    document.getElementById("attendance-flow").classList.remove("hidden");
  },

  closeAttendanceFlow: function () {
    document.getElementById("attendance-flow").classList.add("hidden");
  },

  submitAttendance: function () {
    alert("Attendance submitted successfully! Hours logged.");
    this.closeAttendanceFlow();
  },

  // --- Broadcast Flow Logic ---
  openBroadcastFlow: function (courseName) {
    document.getElementById("broadcast-recipient").innerText = "To: " + (courseName || "Class");
    document.getElementById("broadcast-text").value = "";
    document.getElementById("broadcast-flow").classList.remove("hidden");
  },

  closeBroadcastFlow: function () {
    document.getElementById("broadcast-flow").classList.add("hidden");
  },

  sendBroadcast: function () {
    const text = document.getElementById("broadcast-text").value;
    if(text.trim() === "") {
        alert("Please enter a message to broadcast.");
        return;
    }
    alert("Message sent! It will appear as a push notification on student devices.");
    this.closeBroadcastFlow();
  },

  markStudent: function (id) {
    const studentIndex = unmarkedStudents.findIndex((s) => s.id === id);
    if (studentIndex > -1) {
      const student = unmarkedStudents.splice(studentIndex, 1)[0];
      markedStudents.unshift(student); // Add to top of marked list
      this.renderAttendanceUI();
    }
  },

  renderAttendanceUI: function () {
    const unmarkedGrid = document.getElementById("unmarked-grid");
    const markedList = document.getElementById("marked-list");

    document.getElementById("unmarked-count").innerText =
      unmarkedStudents.length;
    document.getElementById("marked-count").innerText = markedStudents.length;

    // Render Not Yet Marked
    unmarkedGrid.innerHTML = "";
    unmarkedStudents.forEach((s) => {
      unmarkedGrid.innerHTML += `
                <div class="student-avatar" onclick="app.markStudent(${s.id})">
                    <div class="avatar-circle">
                        <img src="https://i.pravatar.cc/150?img=${s.img}" alt="${s.first}">
                    </div>
                    <span>${s.first}<br>${s.last}</span>
                </div>
            `;
    });

    // Render Marked
    markedList.innerHTML = "";
    const now = new Date();
    const timeStr =
      now.getHours().toString().padStart(2, "0") +
      ":" +
      now.getMinutes().toString().padStart(2, "0");

    markedStudents.forEach((s) => {
      markedList.innerHTML += `
                <div class="marked-row">
                    <div class="marked-status"><i class="fa-solid fa-check"></i></div>
                    <div class="avatar-small"><img src="https://i.pravatar.cc/150?img=${s.img}" alt="${s.first}"></div>
                    <div class="marked-info">${s.first} ${s.last}</div>
                    <div class="marked-time">${timeStr}</div>
                </div>
            `;
    });
  },
};

// Event Listeners initialization
document.addEventListener("DOMContentLoaded", () => {
  // Login form submit
  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    app.login();
  });

  // Bottom Navigation switching
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const target = item.getAttribute("data-target");
      app.switchTab(target);
    });
  });
});
