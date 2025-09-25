const timer = document.getElementById('timer')
const startBtn = document.getElementById('start')
const stopBtn = document.getElementById('stop')
const resetBtn = document.getElementById('reset')

let elapsedTime = 0
let startTime = 0
let interval

function formatTime(elapsedTime){
    const hours = Math.floor(elapsedTime / 360000)
    const minutes = Math.floor((elapsedTime % 360000) / 60000)
    const seconds = Math.floor((elapsedTime % 60000) / 1000)
    const milliseconds = Math.floor((elapsedTime % 1000) / 10)

    return`${String(hours).padStart(2, '0')}:
    ${String(minutes).padStart(2, '0')}:
    ${String(seconds).padStart(2, '0')}:
    ${String(milliseconds).padStart(2, '0')}`
}

function startTimer(){
        startTime = Date.now() - elapsedTime
        interval = setInterval(() => {
            elapsedTime = Date.now() - startTime
            timer.textContent = formatTime(elapsedTime)
        }, 10)
        
        startBtn.disabled = true
        stopBtn.disabled = false     
}

function stopTimer(){
    clearInterval(interval)
        elapsedTime = Date.now() - startTime
        startBtn.disabled = false
        stopBtn.disabled = true
}

function resetTimer() {
  clearInterval(interval)
  elapsedTime = 0
  timer.textContent = "00:00:00"
  startBtn.disabled = false
  stopBtn.disabled = true
}

startBtn.addEventListener('click', startTimer)
stopBtn.addEventListener('click', stopTimer)
resetBtn.addEventListener('click', resetTimer)