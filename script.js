// script.js
// Simple Pomodoro timer (25 min work, 5 min break)
let workDuration = 25 * 60; // seconds
let breakDuration = 5 * 60; // seconds
let remaining = workDuration;
let timerInterval = null;
let isRunning = false;
let onBreak = false;

const timerEl = document.getElementById('timer');
const toggleBtn = document.getElementById('toggleBtn');
const startSound = document.getElementById('startSound');
const endSound = document.getElementById('endSound');

function formatTime(sec) {
    const m = Math.floor(sec / 60)
        .toString()
        .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

function updateDisplay() {
    timerEl.textContent = formatTime(remaining);
}

function tick() {
    if (remaining > 0) {
        remaining--;
        updateDisplay();
    } else {
        clearInterval(timerInterval);
        // Play end sound and switch mode
        endSound.play();
        onBreak = !onBreak;
        remaining = onBreak ? breakDuration : workDuration;
        // Notify start of next period
        startSound.play();
        // Auto‑restart timer
        timerInterval = setInterval(tick, 1000);
    }
}

function startTimer() {
    if (!isRunning) {
        isRunning = true;
        toggleBtn.textContent = 'Pause';
        startSound.play();
        timerInterval = setInterval(tick, 1000);
    }
}

function pauseTimer() {
    if (isRunning) {
        isRunning = false;
        toggleBtn.textContent = 'Start';
        clearInterval(timerInterval);
    }
}

toggleBtn.addEventListener('click', () => {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
});

// Initialize display
updateDisplay();
