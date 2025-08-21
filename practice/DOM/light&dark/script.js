let body = document.body;
let themeBtn = document.getElementById("toogleBtn")

themeBtn.addEventListener("click", () => {
    let isDark = body.classList.toggle("dark-mode")
    body.classList.toggle("light-mode", !isDark);
    themeBtn.innerText = isDark ? "Switch to Light mode" : "Switch to Dark mode"
})


