const display = document.getElementById('timeDisplay');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');

let timerID;
let seconds = 0;
let minutes = 0;                    
let hours = 0;

startButton.addEventListener('click', function(){
    clearInterval(timerID);
    updateTimer();
    timerID = setInterval(updateTimer, 1000);
});

stopButton.addEventListener('click', function() {
    clearInterval(timerID);
});

resetButton.addEventListener('click', function() {
    clearInterval(timerID);
    seconds = 0;
    minutes = 0;
    hours = 0;
    display.textContent = "0:0:0";
});

function updateTimer(){
    seconds = seconds + 1;

    if (seconds === 60) {
    seconds = 0;
    minutes = minutes + 1;
    }

    display.textContent = `${hours}:${minutes}:${seconds}`;

}