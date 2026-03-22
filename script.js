const gameArea = document.getElementById("game-area")
const scoreDisplay = document.getElementById("score")
const startBtn = document.getElementById("start")

let score = 0
let gameRunning = false

startBtn.addEventListener("click", startGame)

function startGame(){

score = 0
scoreDisplay.innerText = score
gameRunning = true

spawnBike()

}

function spawnBike(){

if(!gameRunning) return

const bike = document.createElement("div")

bike.classList.add("bike")

bike.innerText = "🏍"

bike.style.left = Math.random()*350 + "px"

bike.style.top = "-50px"

gameArea.appendChild(bike)

let fall = 0

const fallInterval = setInterval(()=>{

fall += 5

bike.style.top = fall + "px"

if(fall > 500){

bike.remove()

clearInterval(fallInterval)

}

},50)

bike.addEventListener("click", ()=>{

score++

scoreDisplay.innerText = score

bike.remove()

clearInterval(fallInterval)

})

setTimeout(spawnBike,1000)

}