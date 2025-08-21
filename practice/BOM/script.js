document.getElementById("openBtn").addEventListener("click", function(){
    window.open("https://google.com", "_blank")
})

let displayTime = document.getElementById("time")
let startBtn = document.getElementById("startBtn")
let stopBtn = document.getElementById("stopBtn")
let resetBtn = document.getElementById("resetBtn")

let time = 0
let inveralId = null;

startBtn.addEventListener("click", function(){
    if (inveralId === null) {
        inveralId = setInterval(() => {
            time++
            displayTime.textContent = time
        }, 1000);
    }
})

stopBtn.addEventListener("click", function(){
    clearInterval(inveralId)
    inveralId = null;
})

resetBtn.addEventListener("click", function(){
    clearInterval(inveralId)
    inveralId = null
    time = 0
    displayTime.textContent = time
})

let userName = navigator.userAgent
let platform = navigator.platform
let screenWidth = screen.width
let screenHeight = screen.height

document.getElementById("platform").textContent = platform
document.getElementById("userName").textContent = userName
document.getElementById("screenResolution").textContent = `${screenWidth * screenHeight}`


let backToTop = document.getElementById("backToTopBtn")

window.addEventListener("scroll", function(){
    if (window.scrollY > 200) {
        backToTop.style.display = "block"
    }else{
        backToTop.style.display = "none"
    }
})

backToTop.addEventListener("click", function(){
    window.scrollTo({
        top : 0,
        behavior : "smooth"
    });
})

window.onbeforeunload = function(e){
    e.preventDefault()

    alert("Are you sure you want to leave this page")
}

