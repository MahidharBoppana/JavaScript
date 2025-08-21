
// let sum = 0
// let i = 1
// while (i <= 5) {
//     sum = sum + i
//     i++
// }
// console.log(sum);

// let countDown = []

// let i = 5
// while (i >= 1) {
//     countDown.push(i)
//     i--
// }
// console.log(countDown);

// const prompt = require("prompt-sync")(); 

// let teaCollection = []

// let tea;

// do {
//     tea = prompt(`Enter Your favouriet tea (Type Stop to finish) : `);

//     if ( tea !== "stop") {
//         teaCollection.push(tea)
//     }
// } while (tea !== "stop");

// console.log(teaCollection);

// let total = 0
// let i = 1

// do{
//     total = total + i
//     i++
// } while(i <= 3)

//     console.log(total);
    
// let multipledValues = []
// let numbers = [2, 4, 6]

// for (let i = 0; i < numbers.length; i++) {
//     // takeNumbers = numbers[i] * 2
//     // multipledValues.push(takeNumbers)
//     multipledValues.push(numbers[i] * 2)
// }
// console.log(multipledValues);


// let cities = ["vijayawada", "Hyderabad", "Vizag", "Kakinada"]
// let cityList = []

// for(let c = 0; c < cities.length; c++){
    // let mycities = cities[c]
    // cityList.push(mycities)
    // cityList.push(cities[c])
// }
// console.log(cityList);

// let teaCollection = ["Green Tea", "black Tea", "chai", "Masala Tea", ]

// let teas = []

// for (let i = 0; i < teaCollection.length; i++) {
//     if (teaCollection[i] === "chai") {
//         break
//     }
//     teas.push(teaCollection[i])    
// }
// console.log(teas);


// let cities = ["New York", "London", "paris", "Berlin"]

// let visitedCIties = []

// for (let c = 0; c < cities.length; c++) {
//     if (cities[c] === "paris") {
//         continue
//     }
//     visitedCIties.push(cities[c])
// }
// console.log(visitedCIties);

// let numbers = [1, 2, 3, 4, 5]
// let smallNumbers= []

// for (const num of numbers) {
//     if (num === 4) {
//         break
//     }
//     smallNumbers.push(num)
// }
// console.log(smallNumbers);


// let teas = ["Green Tea", "chai", "Black Tea", "Herbal tea"]
// let preferredTeas = []

// for (const StoreTeas of teas) {
//     if (StoreTeas === "Black Tea") {
//         continue
//     }
//     preferredTeas.push(StoreTeas)
// }
// console.log(preferredTeas);


// let citiesPopulation = {
//     "india" : 8090897,
//     "usa" : 6546587,
//     "Berlin" :875678,
//     "New YOrk" : 3547647,
// }

// let cityPopulation = {}

// for (const city in citiesPopulation) {
//     if (city === "Berlin") {
//         continue
//     }
//     cityPopulation[city] = citiesPopulation[city]
// }

// console.log(cityPopulation);

let worldCities = {
    "india" : 8090897,
    "usa" : 65467,
    "Berlin" :875678,
    "New YOrk" : 3547647,
}

// let largeCities = {}

// for (const city in worldCities) {
//     if (worldCities[city] < 875678) {
//         break
//     }
//     largeCities[city] = worldCities[city]
// }
// console.log(largeCities);


// let teaCollection = ["Green Tea", "Earl Grey", "Black Tea", "Chaii"]

// let TastedTeas = []

// teaCollection.forEach(function(tea){
//     if(tea === "Black Tea"){
//         return
//     }    
//     TastedTeas.push(tea)
// });
// console.log(TastedTeas);


// let numbers = [2, 5, 7, 9]
// let doubledNumbers = []

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] === 7) {
//         continue
//     }
//     doubledNumbers.push(numbers[i] * 2)
// }
// console.log(doubledNumbers);

let teas = ["Green Tea", "Black Tea", "Chai", "Jasmine Tea", "Herbal Tea"]

let shortTeas = []

for (const tea of teas) {
    if (tea.length >= 10) {
        break
    }
    shortTeas.push(tea)
}
// console.log(shortTeas);


let numBer = [1, 2, 3, 4, 5]
let squares = numBer.map(square)
let cubes = numBer.map(cube)


// console.log(squares);
// console.log(cubes);


function square(element) {
    return Math.pow(element, 2)
}

function cube(element) {
    return Math.pow(element, 3)
}

const dates = ['2024-1-10', '2025-2-20', '2026-3-30'];
let formatDates = dates.map(formatDate)
// console.log(formatDates);


function formatDate(element) {
    let parts = element.split('-');
    return `${parts[2]}-${parts[1]}-${parts[0]}`
}

let evenNums = numBer.filter(isEven)
let oddNums = numBer.filter(isOdd)
// console.log(evenNums);
// console.log(oddNums);



function isEven(element) {
    return element % 2 === 0;
}

function isOdd(element) {
    return element % 2 !== 0;
}

let ages = [10, 12, 14, 16, 18, 20, 22, 24, 26]
let adults = ages.filter(isAdult)
let childs = ages.filter(isChild)

// console.log(adults);
// console.log(childs);


function isAdult(element) {
    return element >= 18;
}

function isChild(element) {
    return element < 18;
}

let words = ['apple', 'banana', 'mango', 'sapota', 'pomogrante', 'coconut']

let longWords = words.filter(isLongWord)
let shortWords = words.filter(isShorterWord);
// console.log(longWords);
// console.log(shortWords);

 

function isLongWord(element) {
    return element.length >= 6
}

function isShorterWord(element) {
    return element.length < 6
}

let prices = [10, 20, 25, 35, 40, 50, 65]

let total = prices.reduce(sum)
// console.log(total);

function sum(accumlator, element) {
    return accumlator + element
}

let grades = [50, 60, 75, 80, 90, 95]
let maxGrade = grades.reduce(getMax)
let minGrade = grades.reduce(getMin)
console.log(minGrade);
console.log(maxGrade);

function getMax(accumlator, element) {
    return Math.max(accumlator, element)
}

function getMin(pervious, next) {
    return Math.min(pervious, next)
}
