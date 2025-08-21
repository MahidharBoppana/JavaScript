let para = document.getElementById("para");
para.textContent = "The text is written using javaScript";

let ChangeBtn = document.getElementById("ChangeBtn");
let changeText = document.querySelector("#changeText");

ChangeBtn.addEventListener("click", function () {
  changeText.textContent = "The text is changed";
});

let list = document.getElementById("list");
let addBtn = document.getElementById("addBtn");
let input = document.getElementById("Input");

addBtn.addEventListener("click", function () {
  let value = input.value.trim();

  if (value === "") {
    alert("enter item");
  }
  let newItem = document.createElement("li");
  newItem.textContent = value;

  let deletebtn = document.createElement("button");
  deletebtn.id = "deleteBtn";
  deletebtn.textContent = "X";
  deletebtn.style.color = "red";
  deletebtn.addEventListener("click", function () {
    newItem.remove();
  });

  list.appendChild(newItem);
  newItem.appendChild(deletebtn);

  input.value = "";
});

document.getElementById("toggleBtn").addEventListener("click", function () {
  let isDark = document.body.classList.toggle("darkMode");
  toggleBtn.innerText = isDark ? "Change LightMode" : "Change DarkMode";
});

document.getElementById("itemList").addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    // Remove highlight from all items
    const items = document.querySelectorAll("#itemList li");
    items.forEach((item) => item.classList.remove("highlight"));

    // Add highlight to the clicked item
    event.target.classList.add("highlight");
  }
});

let form = document.getElementById("Login-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let userName = form.elements["userName"].value.trim();
  let email = form.elements["email"].value.trim();

  if ((userName === "" && email === "@") || email === "") {
    alert("Please enter details");
  } else {
    alert("Form submitted");
  }
});

let Input = document.getElementById("input");
let charCount = document.getElementById("charcout");

Input.addEventListener("input", function () {
  charCount.textContent = Input.value.length;
});

document.getElementById("openModalBtn").addEventListener("click", function () {
  document.getElementById("modal").style.display = "flex";
});

document.getElementById("closeModalBtn").addEventListener("click", function () {
  document.getElementById("modal").style.display = "none";
});

window.addEventListener("click", function (event) {
  if (event.target === modal) {
    document.getElementById("modal").style.display = "none";
  }
});

// Get elements by their IDs
const displayOutput = document.getElementById("displayOutput");
const inPut = document.getElementById("Input");

// Add event listener for keydown on the input field
inPut.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    // Set the text content of displayOutput to trimmed input value
    displayOutput.innerText = inPut.value;
    // Clear the input field
    inPut.value = "";
  }
});
