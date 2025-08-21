// 📌 Problem: Given an array of grocery items, print each item using a loop

// 🔹 Steps to Solve:
// 1.	Define an array groceries containing items.
// 2.	Use a for loop or forEach() to iterate through the array.
// 3.	Print each item.


let groceryItems = ["Flour", "Sugar", "Dal", "TeaPowder"]

for (let g = 0; g < groceryItems.length; g++) {
    // console.log(groceryItems[g]);   
}

groceryItems.forEach(grocery => {
    // console.log(grocery);
});

/*
Problem: Given an array of item prices, calculate the total bill.
🔹 Steps to Solve:
1.	Define an array prices.
2.	Initialize a total variable to 0.
3.	Use a loop to add each price to total.
4.	Print the final total.
*/

let prices = [100, 120, 150, 200, 250]
let total = 0

for (let p = 0; p < prices.length; p++) {
        total = total + prices[p]
}
// console.log(total);

/*
Problem: Given an array of numbers, count how many are even and how many are odd.
🔹 Steps to Solve:
1.	Define an array numbers.
2.	Create two variables evenCount and oddCount (both set to 0).
3.	Use a loop to check if each number is even or odd (num % 2 === 0).
4.	Print the counts.
*/

let number = [1, 2, 3, 4, 5, 6, 7]

let evenCOunt = 0
let oddCount = 0

number.forEach(num => {
    if (num % 2 === 0) {
        evenCOunt++
    }else{
        oddCount++
    }
});

// console.log(`EvenCount : ${evenCOunt} , OddCount : ${oddCount}`);

/*
📌 Problem: Take a string and reverse it.
🔹 Steps to Solve:
1.	Define a message string.
2.	Use a loop to iterate the string in reverse order.
3.	Store reversed characters in a new string.
*/

let message = "Hello"
let reversedSting = ""

for (let s = message.length -1; s >= 0; s--) {
    reversedSting = reversedSting + message[s]
}
// console.log(reversedSting);

/*
📌 Problem: Given an array of temperatures, find the highest and lowest temperature.
🔹 Steps to Solve:
1.	Define an array temperatures.
2.	Assume first value as min and max.
3.	Use a loop to check each temperature and update min/max.
*/

let temperatures = [20, 30, 40, 45, 50, 60]

let min = temperatures[0]
let max = temperatures[0]

for (const temp of temperatures) {
    if (temp < min) {
        min = temp
    }else if(temp > max){
        max = temp 
    }
}

// console.log(`minimum : ${min} , maximum : ${max}`);

/*
📌 Problem: Given an array of numbers, find which numbers appear more than once.
🔹 Steps to Solve:
1.	Define an array votes.
2.	Create an empty object {} to count occurrences.
3.	Use a loop to update the count.
4.	Print numbers that appear more than once.
*/


let votes = [1, 2, 3, 2, 4, 5, 1, 6, 2];
let count = {}

for (const num of votes) {
    count[num] = (count[num] || 0) + 1
}

// console.log("Duplicates:");
for (const key in count) {
    if (count[key] > 1) {
        // console.log(key);
    }
}

/*
📌 Problem: Given a bank balance and a list of transactions, update the balance.
🔹 Steps to Solve:
1.	Define balance and transactions array.
2.	Loop through transactions and update balance.
3.	Print the final balance.
*/

let balance = 3000
let transactions = [1000, -2000, -2000, 3000]

// for (const num of transactions) {
//     balance = balance + num
// }
// console.log(balance);

transactions.forEach(amount => {
    balance = balance + amount
});
// console.log(balance);

/*
Problem: Given an array of student scores, filter out those who scored 50 or more.
🔹 Steps to Solve:
1.	Define an array scores.
2.	Use a loop to check scores >= 50.
3.	Store and print the passing scores.
*/

let scores = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

let passingScores = []

scores.forEach(marks => {
    if (marks >= 50) {
        passingScores.push(marks)
    }
});
// console.log(passingScores);

/*
Problem: Roll a dice (1-6) until you get a 6, and count the number of rolls.
🔹 Steps to Solve:
1.	Use Math.random() to generate dice rolls.
2.	Use a while loop to continue rolling until 6 appears.
3.	Count and print the rolls.
*/

let Count = 0 
let roll;

do {
    roll = Math.floor(Math.random() * 6) + 1
    Count++
    // console.log(roll);
} while (roll !== 6);

// console.log(Count);

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// num.forEach(number => {
//     if (number % 3 == 0) {
//         console.log("Fizz");
//     }else if(number % 5 == 0){
//         console.log("Buzz");
//     }else if(number % 3 == 0 && number % 5 == 0){
//         console.log("FizzBuzz");
//     }
//     else{
//         console.log(number);
//     }
// });
 
let lights = ["Red", "Yellow", "Green"]
let light = 0;
while (light <= lights.length) {
    if (lights[light] === "Red") {
        console.log("Stop!");
    }else if(lights[light] === "Yellow"){
        console.log("Ready To Go...");
    }else if(lights[light] === "Green"){
        console.log("Go....");
    }
    light++
}


let fruits = ["apple", "banana", "Gauva", "kiwi"];

fruits.forEach(upperCase);
fruits.forEach(lowerCase);
fruits.forEach(capitalize);

function upperCase(element) {
    let upperCase = element.toUpperCase();
    console.log(upperCase);
}

function lowerCase(element) {
    let lowerCase = element.toLowerCase();
    console.log(lowerCase);
}

function capitalize(element) {
   console.log(element.charAt(0).toUpperCase() + element.slice(1));
}