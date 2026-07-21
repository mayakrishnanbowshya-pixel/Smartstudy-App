function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value === "") return;

  let li = document.createElement("li");

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  let span = document.createElement("span");
  span.innerText = input.value;

  checkbox.onchange = () => {
    span.style.textDecoration = checkbox.checked ? "line-through" : "none";
    saveTasks();
  };

  let del = document.createElement("button");
  del.innerText = "❌";
  del.onclick = () => {
    li.remove();
    saveTasks();
  };

  li.append(checkbox, span, del);
  document.getElementById("taskList").appendChild(li);

  input.value = "";
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}


function loadTasks() {
  document.getElementById("taskList").innerHTML =
    localStorage.getItem("tasks") || "";
}

loadTasks();

let time = 1500;
let timerInterval = null;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  document.getElementById("time").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

let timeLeft = 1500; // 25 minutes
let timer;

function updateDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;

  document.getElementById("time").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
  if (timer) return;

  timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timer);
      alert("Time's up!");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  timeLeft = 1500;
  updateDisplay();
}

function playSound() {
  let audio = new Audio("https://www.soundjay.com/button/beep-07.wav");
  audio.play();
}

window.onload = function () {

  const weeklyChart = new Chart(document.getElementById("weeklyChart"), {
    type: "bar",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [{
        data: [2, 3, 1, 4, 2, 5, 3],
        backgroundColor: "#4CAF50"
      }]
    }
  });

  const taskChart = new Chart(document.getElementById("taskChart"), {
    type: "doughnut",
    data: {
      labels: ["Completed", "Remaining"],
      datasets: [{
        data: [40, 60],
        backgroundColor: ["#4CAF50", "#f44336"]
      }]
    }
  });



const studyChart = new Chart(document.getElementById("studyChart"), {
  type: "line",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Study Hours",
      data: [2, 3, 1.5, 4, 3.5, 5, 2],
      borderColor: "#2196F3",
      backgroundColor: "rgba(33, 150, 243, 0.2)",
      fill: true,
      tension: 0.4
    }]
  }
});

};
function toggleDark() {
  document.body.classList.toggle("dark");
}