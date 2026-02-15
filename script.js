function openApp() {
    document.getElementById("planner").classList.remove("hidden");
}

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText === "") return;

    let li = document.createElement("li");
    li.textContent = taskText;
    li.onclick = function() {
        li.style.textDecoration = "line-through";
    };

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}

// Pomodoro Timer
let time = 1500;
let interval;

function startTimer() {
    interval = setInterval(() => {
        if (time <= 0) {
            clearInterval(interval);
            alert("Session Complete!");
        } else {
            time--;
            updateTimer();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(interval);
    time = 1500;
    updateTimer();
}

function updateTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    document.getElementById("timer").textContent =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}
