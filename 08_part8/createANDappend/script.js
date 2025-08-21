document.getElementById("create").addEventListener("click", function(){
    let container = document.getElementById("container")
    let para = document.createElement("p")
    container.appendChild(para)
    para.textContent = "new element"
})


document.getElementById("insertBefore").addEventListener("click", function(){
    let container = document.getElementById("container")
    let firstElement = document.createElement("p")
    firstElement.innerText = "insert Before element text"
    let newpara = container.children[0]
    container.insertBefore(firstElement, newpara)

    document.getElementById("remove").addEventListener("click", function(){
        // container.firstElementChild.remove()
        container.removeChild(firstElement)
    })
})


document.getElementById("add").addEventListener("click", function(){
    let input = document.getElementById("input")
    let output = document.getElementById("output")
        output.textContent = input.value
})
