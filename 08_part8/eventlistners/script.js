document.getElementById("btn").addEventListener("dblclick", function(){
    alert("Hii Hello")
})

document.getElementById("tasklist").addEventListener("click", function(event){
    if (event.target) {
        event.target.remove()
    }
})

document.getElementById("feedbackForm").addEventListener("submit", function (event) {
    event.preventDefault()
    let feedback = document.getElementById("feedbackInput").value;
    console.log(feedback);
    document.getElementById("feedbackDisplay").textContent = `feedback : ${feedback}`;
})

