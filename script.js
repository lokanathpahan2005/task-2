document.addEventListener("DOMContentLoaded", () => {
  // LOGIN LOGIC
  const loginForm = document.getElementById("login-form");
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const passwordField = document.getElementById("password");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");

  const loginSection = document.getElementById("login-section");
  const todoSection = document.getElementById("todo-section");
  const usernameDisplay = document.getElementById("username-display");

  // Restore login if user already logged in
  if (localStorage.getItem("userName")) {
    loginSection.classList.add("hidden");
    todoSection.classList.remove("hidden");
    usernameDisplay.textContent = `Welcome, ${localStorage.getItem("userName").toUpperCase()}!`;
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const password = passwordField.value;

    let isValid = true;

    if (name === "") {
      nameError.textContent = "Name is required.";
      isValid = false;
    }

    const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (email === "") {
      emailError.textContent = "Email is required.";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Invalid email format.";
      isValid = false;
    }

    if (password.length < 6) {
      passwordError.textContent = "Password must be at least 6 characters.";
      isValid = false;
    }

    if (isValid) {
      localStorage.setItem("userName", name);
      loginSection.classList.add("hidden");
      todoSection.classList.remove("hidden");
      usernameDisplay.textContent = `Welcome, ${name.toUpperCase()}!`;
    }
  });

  // TO-DO LIST LOGIC
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  renderTasks();

  todoForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const task = todoInput.value.trim();
    if (!task) return;

    tasks.push({ text: task, done: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    todoInput.value = "";
  });

  function renderTasks() {
    todoList.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.textContent = task.text;

      if (task.done) li.classList.add("done");

      const icons = document.createElement("div");
      icons.classList.add("task-icons");

      const done = document.createElement("span");
      done.innerHTML = "✔️";
      done.addEventListener("click", () => {
        tasks[index].done = !tasks[index].done;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();

        const animation = document.getElementById("completion-animation");
        animation.classList.remove("hidden");
        setTimeout(() => animation.classList.add("hidden"), 2000);
      });

      const edit = document.createElement("span");
      edit.innerHTML = "✏️";
      edit.addEventListener("click", () => {
        const newText = prompt("Edit task:", task.text);
        if (newText) {
          tasks[index].text = newText;
          localStorage.setItem("tasks", JSON.stringify(tasks));
          renderTasks();
        }
      });

      const del = document.createElement("span");
      del.innerHTML = "❌";
      del.addEventListener("click", () => {
        tasks.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
      });

      icons.appendChild(done);
      icons.appendChild(edit);
      icons.appendChild(del);

      li.appendChild(icons);
      todoList.appendChild(li);
    });
  }

  // LIVE DATE & TIME
  function updateClock() {
    const now = new Date();
    const dateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    document.getElementById("current-date").textContent = now.toLocaleDateString(undefined, dateOptions);
    document.getElementById("current-time").textContent = now.toLocaleTimeString();
  }
  setInterval(updateClock, 1000);
  updateClock();
  
  // DIGITAL CLOCK (standalone) — update only if a #clock container exists.
  function updateDigitalClock() {
    const clockContainer = document.getElementById('clock');
    if (!clockContainer) return; // nothing to do on pages without the standalone clock

    const hoursEl = clockContainer.querySelector('#hours');
    const minutesEl = clockContainer.querySelector('#minutes');
    const secondsEl = clockContainer.querySelector('#seconds');
    const ampmEl = clockContainer.querySelector('#ampm');

    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 -> 12

    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    if (ampmEl) ampmEl.textContent = ampm;
  }
  // update every second
  setInterval(updateDigitalClock, 1000);
  updateDigitalClock();

  // CALENDAR
  const calendarGrid = document.getElementById("calendar-grid");
  const calendarMonthYear = document.getElementById("calendar-month-year");
  let currentDate = new Date();

  function renderCalendar(date) {
    calendarGrid.innerHTML = "";
    const year = date.getFullYear();
    const month = date.getMonth();

    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 0);
    const startDay = startDate.getDay();
    const totalDays = endDate.getDate();

    const monthName = date.toLocaleString("default", { month: "long" });
    calendarMonthYear.textContent = `${monthName} ${year}`;

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    days.forEach((day) => {
      const div = document.createElement("div");
      div.className = "header";
      div.textContent = day;
      calendarGrid.appendChild(div);
    });

    for (let i = 0; i < startDay; i++) {
      calendarGrid.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= totalDays; day++) {
      const div = document.createElement("div");
      div.textContent = day;

      const today = new Date();
      if (
        day === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear()
      ) {
        div.classList.add("today");
      }

      div.addEventListener("click", () => {
        [...calendarGrid.querySelectorAll("div")].forEach(d => d.classList.remove("selected"));
        div.classList.add("selected");
      });

      calendarGrid.appendChild(div);
    }
  }

  document.getElementById("prev-month").addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
  });

  document.getElementById("next-month").addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
  });

  renderCalendar(currentDate);
});

// 🌙 Theme Toggle Logic
const toggle = document.getElementById("theme-switch");
const themeLabel = document.getElementById("theme-label");
if (toggle) {
  // only attach if element is present to avoid runtime errors on pages without the control
  toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");
    if (themeLabel) themeLabel.textContent = toggle.checked ? "🌙 Dark Mode" : "☀️ Light Mode";
  });
}

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
  themeLabel.textContent = toggle.checked ? "🌙 Dark Mode" : "☀️ Light Mode";
});
