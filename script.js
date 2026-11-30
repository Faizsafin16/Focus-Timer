const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

let currentMode = "focus";
let remainingSeconds = FOCUS_SECONDS;
let timerId = null;

const timeDisplay = document.getElementById("timeDisplay");
const modeLabel = document.getElementById("modeLabel");
const focusModeBtn = document.getElementById("focusModeBtn");
const breakModeBtn = document.getElementById("breakModeBtn");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function formatTime(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(remainingSeconds);
  document.title = `${formatTime(remainingSeconds)} - Focus Timer`;
}

function switchMode(mode) {
  clearInterval(timerId);
  timerId = null;
  currentMode = mode;

  if (mode === "focus") {
    remainingSeconds = FOCUS_SECONDS;
    modeLabel.textContent = "Mode: Fokus";
    focusModeBtn.classList.add("active");
    breakModeBtn.classList.remove("active");
  } else {
    remainingSeconds = BREAK_SECONDS;
    modeLabel.textContent = "Mode: Istirahat";
    breakModeBtn.classList.add("active");
    focusModeBtn.classList.remove("active");
  }

  updateDisplay();
}

startBtn.addEventListener("click", () => {
  if (timerId !== null) return;

  timerId = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
      updateDisplay();
    } else {
      clearInterval(timerId);
      timerId = null;
      alert(currentMode === "focus" ? "Waktu fokus selesai!" : "Waktu istirahat selesai!");
    }
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
});

resetBtn.addEventListener("click", () => {
  switchMode(currentMode);
});

focusModeBtn.addEventListener("click", () => switchMode("focus"));
breakModeBtn.addEventListener("click", () => switchMode("break"));

updateDisplay();