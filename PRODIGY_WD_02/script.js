let timer;
let startTime = 0;
let elapsed = 0;
let running = false;

function formatTime(ms) {
  let seconds = Math.floor(ms / 1000) % 60;
  let minutes = Math.floor(ms / 60000) % 60;
  let hours = Math.floor(ms / 3600000);

  return (
    String(hours).padStart(2, '0') + ":" +
    String(minutes).padStart(2, '0') + ":" +
    String(seconds).padStart(2, '0')
  );
}

function update() {
  let now = Date.now();
  elapsed = now - startTime;
  document.getElementById("display").innerText = formatTime(elapsed);
}

function start() {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsed;
    timer = setInterval(update, 1000);
  }
}

function pause() {
  running = false;
  clearInterval(timer);
}

function reset() {
  running = false;
  clearInterval(timer);
  elapsed = 0;
  document.getElementById("display").innerText = "00:00:00";
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (running) {
    let li = document.createElement("li");
    li.innerText = formatTime(elapsed);
    document.getElementById("laps").appendChild(li);
  }
}