//Variables, Operators, Primitive Datatypes

// let userName = "Mahidhar"
// console.log(userName);

// const birthyear = "27/11/2004"
// console.log(birthyear);

// birthyear = "26/1/2005"
// console.log(birthyear);

// let isLearning = true
// console.log(isLearning);

// let userName = "Mahidhar"
// console.log(userName);
// console.log(typeof(userName));

// let Number = 102
// console.log(Number);
// console.log(typeof(Number));

// let isTrue = true
// let isFalse = false

// console.log(isTrue);
// console.log(typeof(isTrue));
// console.log(isFalse);
// console.log(typeof(isFalse));

// let isNull = null
// let isUndefined = undefined;
// let isUndefined1;

// console.log(isNull);
// console.log(typeof(isNull));
// console.log(isUndefined);
// console.log(typeof(isUndefined));
// console.log(isUndefined1);
// console.log(typeof(isUndefined1));

// let Sym = Symbol()
// console.log(Sym);
// console.log(typeof(Sym));

// let big = BigInt(1234567890)
// console.log(big);
// console.log(typeof(big));

// let num1 = 10;
// let num2 = "10";
// console.log(num1 == num2);
// console.log(num1 === num2);

// let result = true + false;
// console.log(result);
// console.log(typeof result);

// let num1 = null
// console.log(typeof(num1));

// let num2 = undefined
// console.log(num2);

// console.log(10 + 5 * 2); //20
// console.log((10 + 5) * 2); //30

// let length = 10
// let width = 8
// let area = length * width
// console.log(area);

// let x = 10;
// x += 5;
// x *= 2;
// console.log(x);

// console.log(5 == "5");
// console.log(5 === "5");
// console.log(10 != "10");
// console.log(10 !== "10");

// console.log(true && false);
// console.log(true || false);
// console.log(!true);

// let num = 12

// console.log((num > 10 && num % 2 == 0) ? true  : false);

// let y = 5;
// console.log(y++);
// console.log(y--);
// console.log(y);

// let num = -10

// let result = num >=0 ? "positive" : "negative"

// console.log(result);

function stringToNumber(input) {
  let num = Number(input);
  if (isNaN(num)) {
    return "Not a Number";
  } else {
    return num;
  }
}
// console.log(stringToNumber("43"));

function flipBoolean(input) {
  return !Boolean(input);
}
// console.log(flipBoolean(true));

// function whatAmI(input) {
//     let num = Number(input)
//     if (isNaN(num)) {
//         return "I am A string"
//     }
//     else{
//         return "I am a Number"
//     }
// }
// console.log(whatAmI("Hello"));

function whatAmI(input) {
  let num = Number(input);

  if (!isNaN(num)) {
    return "i am a number";
  } else if (typeof input === "string" || input === "") {
    return "I am a string";
  } else {
    return "Something";
  }
}
// console.log(whatAmI(true));

// let Boolean = ""
// if(Boolean == ""){
//     console.log("true");

// }else{
//     console.log("false");

// }

let check = -0;
if (check) {
  // console.log("truthy");
} else {
  // console.log("falsy");
}

let a = 10;
let b = 20;

// console.log(a + b);
// console.log(b - a);
// console.log(a * b);
// console.log(b / a);
// console.log(b % a);
let result = a;
result++;
// console.log(result);
// console.log(b--);

function filterNumber(arr) {
  let filter = arr.filter((num) => typeof num === "number");
  return filter;
}
// console.log(filterNumber([1, 2, 3, "hello", true]));

function reverseArry(arr) {
  return arr.reverse();
}
// console.log(reverseArry([1,2,3,4]));

function findMax(arr) {
  return Math.max(...arr);
}
// console.log(findMax([1, 2, 3, 4, 5]));

function removeDuplicates(arr) {
    let duplicates = arr.filter((item, index) => arr.indexOf(item) !== index)
    return [...new Set(duplicates)]
}
// console.log(removeDuplicates([1, 2, 3, 1, 2, 4]));


function flattenArray(arr) {
    let flat = arr.flat(Infinity);
    return flat
}
// console.log(flattenArray([1,2,[3,4,[5, 6]]]));

function sumOfn(num){
    let sum = 0
    let number = []
    for (let i = 0; i < num; i++) {
        sum = sum + i
        number.push(i)
    }
    return [number, sum]
}
// console.log(sumOfn(5));

function multiTable(n) {
    let table = []
    for (let i = 1; i <= 10; i++) {
        table.push(`${n} x ${i} = ${n * i}`)
    }
    return table
}
// console.log(multiTable(8));


function countVowels(str) {
    let vowels = "aeiouAEIOU"
    let count = 0

   for (const char of str) {
    if (vowels.includes(char)) {
        // console.log(char);
        count++
    }else{
        // console.log("Nope")
    }
   }
    return count
}
// console.log(countVowels("javascriptloops"));


// const filterEvenNumbers = (arr) => (arr.filter(item => item % 2 == 0));

// console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

// let sumOfPositiveNumbers = (arr) => (arr.filter((num) => num > 0).reduce((sum , num) => sum + num))
// console.log(sumOfPositiveNumbers([1, 2, 3, 4, 5]));
 
let squareNumbers = (arr)=> {
    return arr.map(num => num * num)
}
// console.log(squareNumbers([1,2,3,4]));

let filterEvenNumbers = (arr)=>{
  return arr.filter(even => even % 2 === 0)
}
// console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

let sumOfPositiveNumbers = (arr) =>{
  return arr.filter(num => num > 0).reduce((sum , num)=> sum + num)
}
// console.log(sumOfPositiveNumbers([-1, 1, 2, 3, 4, 5, -5, -3]));

let getnames = (arr)=> {
  return arr.map(obj => obj.name)
}

const people = [
  {name : "Mahidhar", age : 20},
  {name : "Harsha", age : 21}
]

// console.log(getnames(people));


// const findLongestWord = (arr)=>{
//   return arr.reduce((longest, word)=> word.length > longest.length ? word : longest, "")
// } 
// let fruits = ["apple", "bannana", "kiwi", "Green apple"]
// console.log(findLongestWord(fruits));

function findLongestWord(arr){
  let longest = ""

  for (let word of arr) {
      if(word.length > longest.length){
        longest = word
      }
  }
  return longest
}

let fruits = ["apple", "bannana", "kiwi", "Green apple"]
console.log(findLongestWord(fruits));