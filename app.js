const bells = new Audio('./sounds/bell.wav')
const startBtn = document.querySelector('.btn-start')
const session = document.querySelector('.minutes')
let myInterval
let state = true

const pauseBtn = document.createElement('button')
pauseBtn.className = 'btn-pause'
pauseBtn.textContent = 'pause'
const resetBtn = document.createElement('button')
resetBtn.className = 'btn-reset'
resetBtn.textContent = 'reset'

const appCircle = document.querySelector('.app-circle')
appCircle.appendChild(pauseBtn)
appCircle.appendChild(resetBtn)

let isPaused = false
let initialMinutes = Number.parseInt(session.textContent)
let totalSeconds = initialMinutes * 60

const updateSeconds = () => {
  if (isPaused) return
  const minuteDiv = document.querySelector('.minutes')
  const secondDiv = document.querySelector('.seconds')
  totalSeconds--
  let minutesLeft = Math.floor(totalSeconds / 60)
  let secondsLeft = totalSeconds % 60
  if (secondsLeft < 10) {
    secondDiv.textContent = '0' + secondsLeft
  } else {
    secondDiv.textContent = secondsLeft
  }
  minuteDiv.textContent = `${minutesLeft}`
  if (minutesLeft === 0 && secondsLeft === 0) {
    bells.play()
    clearInterval(myInterval)
    state = true
  }
}

const appTimer = () => {
  if (state) {
    state = false
    isPaused = false
    initialMinutes = Number.parseInt(session.textContent)
    totalSeconds = initialMinutes * 60
    updateSeconds() // update immediately
    myInterval = setInterval(updateSeconds, 1000)
  } else {
    alert('Session has already started.')
  }
}

const pauseTimer = () => {
  if (!state) {
    isPaused = !isPaused
    pauseBtn.textContent = isPaused ? 'resume' : 'pause'
  }
}

const resetTimer = () => {
  clearInterval(myInterval)
  state = true
  isPaused = false
  pauseBtn.textContent = 'pause'
  totalSeconds = initialMinutes * 60
  const minuteDiv = document.querySelector('.minutes')
  const secondDiv = document.querySelector('.seconds')
  minuteDiv.textContent = initialMinutes
  secondDiv.textContent = '00'
}

startBtn.addEventListener('click', appTimer)
pauseBtn.addEventListener('click', pauseTimer)
resetBtn.addEventListener('click', resetTimer)
