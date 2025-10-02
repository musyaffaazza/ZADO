const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filterInput = document.getElementById("filterInput");
const filterDate = document.getElementById("filterDate");
const resetBtn = document.getElementById("resetBtn");
const emptyMsg = document.getElementById("emptyMsg");

// Cek list kosong
function checkEmpty() {
  if (todoList.children.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }
}

// Tambah Task
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Please fill out both fields!");
    return;
  }

  addTask(task, date);

  taskInput.value = "";
  dateInput.value = "";
});

function addTask(task, date) {
  const li = document.createElement("li");

  const taskInfo = document.createElement("span");
  taskInfo.innerHTML = `<strong>${task}</strong><small>Due: ${date}</small>`;

  // tombol status
  const statusBtn = document.createElement("button");
  statusBtn.textContent = "Done";
  statusBtn.classList.add("status-btn");

  statusBtn.addEventListener("click", function () {
    li.classList.toggle("done");
    if (li.classList.contains("done")) {
      statusBtn.textContent = "Undo";
    } else {
      statusBtn.textContent = "Done";
    }
  });

  // tombol delete
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", function () {
    li.remove();
    checkEmpty();
  });

  li.setAttribute("data-task", task.toLowerCase());
  li.setAttribute("data-date", date);

  li.appendChild(taskInfo);

  const actionDiv = document.createElement("div");
  actionDiv.appendChild(statusBtn);
  actionDiv.appendChild(deleteBtn);

  li.appendChild(actionDiv);
  todoList.appendChild(li);

  checkEmpty();
}

// Filter by text & date
filterInput.addEventListener("keyup", filterTasks);
filterDate.addEventListener("change", filterTasks);

function filterTasks() {
  const textFilter = filterInput.value.toLowerCase();
  const dateFilter = filterDate.value;

  const tasks = todoList.getElementsByTagName("li");

  Array.from(tasks).forEach(function (taskItem) {
    const taskName = taskItem.getAttribute("data-task");
    const taskDate = taskItem.getAttribute("data-date");

    const matchText = taskName.includes(textFilter);
    const matchDate = dateFilter === "" || taskDate === dateFilter;

    if (matchText && matchDate) {
      taskItem.style.display = "";
    } else {
      taskItem.style.display = "none";
    }
  });
}

// Reset filter
resetBtn.addEventListener("click", function () {
  filterInput.value = "";
  filterDate.value = "";
  filterTasks(); // tampilkan semua lagi
});

// Cek saat pertama load
checkEmpty();
