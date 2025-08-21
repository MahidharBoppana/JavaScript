let title = document.getElementById("id")
title.innerText = "The content is written from javascript";
console.log(title);

let parra = document.querySelector(".class")
parra.style.color = "blue"
parra.style.fontSize = "50px"

console.log(parra);

let input = document.getElementsByTagName("input")
input.value;
console.log(input);


let para = document.getElementById("description")
let toggle = document.getElementById("togglebtn");
toggle.addEventListener("click", () => {
    para.classList.toggle("hidden");
});


document.getElementById("textChangeButton").addEventListener("click", function(){
    let paragraph = document.getElementById("myParagraph");
    paragraph.textContent = "Changed Text";
})

document.getElementById("HighLightText").addEventListener("click", function(){
    let citieslist = document.getElementById("citiesList")
    citieslist.lastElementChild.classList.add("highlight")
})


document.getElementById("changeOrder").addEventListener("click", function(){
    let coffeetype = document.getElementById("coffeeType")
    coffeetype.innerText = "Esperso"
})

document.getElementById("addNewItem").addEventListener("click", function(){
    let newItem = document.createElement("li")
    newItem.textContent = "Eggs"

    document.getElementById("newItem").appendChild(newItem)

})

document.getElementById("Delete").addEventListener("click", function(){
   let Delete =  document.getElementById("taskList")
   Delete.lastElementChild.remove();
})