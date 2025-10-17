let time = 0;
let isRunning = false;
let timer;

function updateDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  console.clear();
  console.log(
    `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`
  );
}

function startStop() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      time++;
      updateDisplay();
    }, 1000);
    console.log("Stopwatch started");
  } else {
    isRunning = false;
    clearInterval(timer);
    console.log("Stopwatch stopped");
  }
}

function reset() {
  clearInterval(timer);
  isRunning = false;
  time = 0;
  updateDisplay();
  console.log("Stopwatch reset");
}


startStop();
