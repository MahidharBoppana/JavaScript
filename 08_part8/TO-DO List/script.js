let input = document.getElementById("input")
let addbtn = document.getElementById("addbtn")
let tasklist = document.getElementById("taskList")

addbtn.addEventListener("click", function(){
    let task = document.createElement("li")
    task.style.listStyle = "none"
    let checkBox = document.createElement("input")
    checkBox.type = "checkbox"

    let span = document.createElement("span")
    span.textContent = input.value

    let Delete = document.createElement("button")
    Delete.innerText = "X"
    Delete.style.color = "red"

    Delete.addEventListener("click", function(){
        task.remove()
    })

    checkBox.addEventListener("change", function(){
        span.style.textDecoration = this.checked ? "line-through" : "none"
    })

    task.appendChild(checkBox)
    task.appendChild(span)
    tasklist.appendChild(task)
    task.appendChild(Delete)

    input.value = ""
})