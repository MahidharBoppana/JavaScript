// Conditionall practice questions

// let number = 14

// if (number >= 0) {
//     console.log("Number is positive");
    
// } else {
//     console.log("It is Not a positive number");
// }

// let num  = 4

// if (num % 2 == 0) {
//     console.log("The number is even");
// } else {
//     console.log("The number is odd");
// }

// let age = 12

// if (age >= 18) {
//     console.log("Your are eligible for vote");
// } else {
//     console.log("You are not eligible for vote");
// }

// let num = 0

// if (num > 0) {
//     console.log("number is positive");
// } 
// else if (num < 0){
//     console.log("number is negative");
// }
// else {
//     console.log("Zero");
// }

// let password = "admin123";

// if (password === "admin123") {
//     console.log("Access granted");
    
// } else {
//     console.log("Access Denied");
// }

// let leapYear = 2004

// if (leapYear % 4 == 0 && leapYear % 100 != 0 ) {
//     console.log("yes");
    
// } else {
//     console.log("No");
    
// }

// let score = 79;

// if (score >= 90) {
//     console.log("Grade A");
// }
// else if(score >= 80 && score <= 89){
//     console.log("Grade B");
// }
// else if (score >= 70 && score <= 79){
//     console.log("Grade C");
// }
// else if (score >= 60 && score <= 69){
//     console.log("Grade D");   
// }
// else {
//     console.log("Fail");
    
// }

// let hours = new Date().getHours();

// if (hours >= 5 && hours <12) {
//     console.log("good morning");
// }
// else if (hours >=12 && hours < 18){
//     console.log("Good afterNoon");
// }
// else{
//     console.log("good Night");
// }

// let num = 3

// let result = num % 2 == 0 ? "even" : "odd"

// console.log(result);

// let age = 18


// let check = age >= 18 ? "Adult" : "minor"

// console.log(check);

// let num = 1

// let check = (num > 0) ? "positive" : (num < 0) ? "negative" : "zero"

// console.log(check);

// let age = 18
// memberShipCard = true

// if (age >= 18 && true) {
//     console.log("you can go to the culb");
// }
// else{
//     console.log("Nope, Sorry you are not eligible");
// }

// let num = 30

// if (num >= 10 && num <= 50) {
//     console.log("Your number is between 10 to 50");
// }
// else{
//     console.log("No");
// }

// let Access = "admin"

// if (Access === "admin" || Access === "moderator") {
//     console.log("Access granted");
// }
// else{
//     console.log("Access denied");
    
// }

// let num = 29
// if (num % 5 != 0) {
//     console.log("not divisible");
// }
// else{
//     console.log("divisible");   
// }


// let day = 3

// switch(day){
//     case 1 :
//         console.log("Monday");
//         break

//     case 2 :
//         console.log("Tuesday");
//         break
//     case 3 :
//         console.log("Wednesday");
//         break
//     case 4 :
//         console.log("Thursday");
//         break
//     case 5:
//         console.log("Friday");
//         break
//     case 6:
//         console.log("Saturday");
//         break
//     case 7:
//         console.log("Sunday");
//         break
//     default:
//         console.log("Invalid day");
// }

// let fruit = "Apple"

// switch(fruit){
//     case "Apple":
//         console.log("Apple");
//         break
//     case "Bannana":
//         console.log("Bannana");
//         break
//     case "Gauva":
//         console.log("Gauva");
//         break
//     default:
//         console.log("unknown fruit");
        
// }

// let traficLight = "Red"

// switch(traficLight.toLowerCase()){
//     case "red":
//         console.log("Stop");
//         break
//     case "Yellow":
//         console.log("Slow Down");
//         break
//     case "Green":
//         console.log("Go")
// }

// let num = 15

// if (num % 3 == 0 && num % 5 == 0) {
//     console.log("Number is divisible by 3 & 5");
// }
// else{
//     console.log("Nope, It is not divisible by 3 & 5");
// }

// let num1 = 5, num2 = 10, num3 = 8

// if (num1 >= num2 && num1 >= num3) {
//     console.log("Number 1 is greater");
// }else if(num2 >= num1 && num2 >= num3){
//     console.log("Number 2 is greater");
// }else if(num3 >= num1 && num3 >= num2){
//     console.log("Number 3 is greater");
// }else{
//     console.log("Invalid Number");
// }

// let side1 = 5, side2 = 7, side3 = 10;

// if (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1) {
//     console.log("The triangle is valid");
// }else{
//     console.log("The triangle is invalid");
// }

// let char = "z"

// char = char.toLowerCase()

// if ("aeiou".includes(char)) {
//     console.log("It is an vowel");
// }
// else if(char >= "a" || char <= "z"){
//     console.log("It is consonant");
// }else{
//     console.log("It is not a letter");
// }


const prompt = require("prompt-sync")(); 


// let userChoice = "rock";
let userChoice = prompt("Enter rock, paper or scissors: ").toLowerCase();
// let computerChoice= prompt("Enter rock, paper or scissors: ").toLowerCase();

let choice = ["rock", "paper", "scissors"];

let computerChoice = choice[Math.floor(Math.random() * 3)];

console.log(`your choice: ${userChoice}`);
console.log(`computer choice: ${computerChoice}`);

if (userChoice === computerChoice) {
    console.log("It's tie!");
    
}
else if((userChoice === "rock" && computerChoice === "scissors") ||
(userChoice === "paper" && computerChoice === "rock") ||
(userChoice === "scissors" && computerChoice === "paper")
){
    console.log("you win!");
}

else if((userChoice === "rock" && computerChoice === "paper") ||
(userChoice === "scissors" && computerChoice === "rock") ||
(userChoice === "paper" && computerChoice === "scissors")
){
    console.log("you loose!");
}
else{
    console.log("choose the correct choice of rock , paper or scissors");   
}