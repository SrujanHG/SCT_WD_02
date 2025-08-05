let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let laps = [];

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');

function formatTime(ms) {
  const date = new Date(ms);
  const h = String(date.getUTCHours()).padStart(2, '0');
  const m = String(date.getUTCMinutes()).padStart(2, '0');
  const s = String(date.getUTCSeconds()).padStart(2, '0');
  const msStr = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${h}:${m}:${s}.${msStr}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function start() {
  if (!timerInterval) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 10);
  }
}

function pause() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function reset() {
  pause();
  elapsedTime = 0;
  laps = [];
  updateDisplay();
  renderLaps();
}

function lap() {
  if (timerInterval) {
    laps.push(elapsedTime);
    renderLaps();
  }
}

function renderLaps() {
  lapsList.innerHTML = '';
  laps.forEach((lapTime, i) => {
    const li = document.createElement('li');
    li.textContent = `Lap ${i+1}: ${formatTime(lapTime)}`;
    lapsList.appendChild(li);
  });
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

updateDisplay();
