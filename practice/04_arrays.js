// Create an array named fruits with "Apple", "Banana", and "Mango".

let fruits = ["Apple", "Cherry","cherry","Bannana", "Mango"]

// Access the second element of the fruits array and log it.

// let Access = fruits[1]
// console.log(Access);

// Change the last element of the fruits array to "Orange".

// fruits[2] = "Orange"
// let changedArray = fruits
// console.log(changedArray);

// fruits.splice(2, 2, "Orange")
// console.log(fruits);

// Add "Grapes" to the end of the fruits array.

// fruits[fruits.length] = "Grapes"
// fruits.push("Grapes")
// console.log(fruits);

// Remove the first element of the fruits array.

// console.log(fruits);

// fruits.shift()
// console.log(fruits);

// Find the length of the fruits array.

// console.log(fruits.length);

// Check if "Banana" exists in the fruits array.

// console.log(fruits.includes("Bannana"));

// Find the index of "Mango" in the fruits array.

// console.log(fruits.indexOf("Mango"));

// Sort the fruits array in alphabetical order.

// console.log(fruits.sort());

// fruits.sort((a, b) => a.localeCompare(b))
// console.log(fruits);

// Reverse the fruits array order.
// console.log(fruits.sort((a, b) => a.localeCompare(b)).reverse());

// Create a new array that combines fruits with ["Pineapple", "Watermelon"].

// let newFruits = [...fruits, "pineapple", "WaterMelon"]
let newFruits = fruits.concat("PineApple", "WaterMelon")
// console.log(newFruits);

// Use a loop to print each element of the fruits array.

for (let f  = 0; f < fruits.length; f++) {
        // console.log(fruits[f]);
}
// fruits.forEach(fruit => console.log(fruit));

// Filter numbers greater than 10 from [5, 12, 8, 20, 15].

let number = [2, 4, 6, 8, 10, 12, 14, 2, 4, 6, 8]

let filteredarray = number.filter(num => num > 10)
// console.log(filteredarray);
// console.log(number.filter(num => num > 10));


// let doubled = number.map(num => num * 2)
// console.log(doubled);


// let uniqueValues = [...new Set(number)]
let uniqueValues = [new Set(number)]
// console.log(uniqueValues);

let num = [1, 2, 3, 4, 5,  2]
// let index = num.indexOf(1, 2)
// let index = num.lastIndexOf(2)
// let isThere = num.includes(4)
// console.log(isThere);
// console.log(index);

// let find = num.find(function(n){
//         return n >= 2
// })

// console.log(find);

// let findIn = num.findIndex(function(n){
//         return n > 2
// })
// console.log(findIn);

let num1 = [2, 4, 6, 7, 8]

// let some = num1.some(function(n){
//         return n % 2 === 0
// })
// console.log(some);


// let every = num1.every(function(n){
//         return n % 2 == 0
// })
// console.log(every);

num1.forEach(function(n){
        if(n % 2 === 0){
                // console.log(n); 
        }
})

let map = num1.map(function(n){
        return n * n
})
// console.log(map);

let transactions = [1000, 2000, 3000, 4000, -4500]

// let firstWithdrawal = transactions.find(function(n){
//         return n < 0
// })
// console.log(firstWithdrawal);

let firstWithdrawal = transactions.findIndex(function(n){
        return n > 1000
})
// console.log(firstWithdrawal);

let even = num1.filter(function(n){
        return n % 2 === 0
})
// console.log(even);



let reduce = num1.reduce(function(acc, current){
        return (acc  + current)
})
// console.log(reduce);

let fruit = ["apple", "green apple", "banana", "blue berry", "black berry"]

let join = fruit.join(", ")
// console.log(join);


let array = [1, 2, 3, [4, 5, [6, [7, 8]]]]

// let flat = array.flat()
// let flat1 = array.flat(2)
// let flatinfi = array.flat(Infinity)
// console.log(flat);
// console.log(flat1);
// console.log(flatinfi);

let array1 = [1, 2, 3, 4, 5, 6]

let Check = Array.isArray(array1)

// console.log(Check);

let change = array1.toString()
// console.log(change);
// console.log(typeof change);

// 12.	Use a loop to print each element of the fruits array.

let myFruit = ["apple", "green apple", "banana", "blue berry", "black berry"]

let newArray = []

myFruit.forEach(function(fruits){
        // console.log(fruits);
})

// 13.	Filter numbers greater than 10 from [5, 12, 8, 20, 15].

let filter = [5, 12, 8, 20, 15]

let myFilteredArray = filter.filter(function(Check){
        return Check > 10 
})
// console.log(myFilteredArray);

// 14.	Double each number in [2, 4, 6, 8] using .map().

// let myNumber = [5, 12, 8, 20, 15]

// let doubled = myNumber.map(function(d){
//         return d * 2
// })
// console.log(doubled);


// 15.	Remove duplicates from [1, 2, 2, 3, 4, 4, 5].

let duplicates = [1, 2, 2, 3, 4, 5, 5 ]

let Removedupli = [...new Set(duplicates)]
// console.log(Removedupli);

// 16.	Find the sum of [3, 7, 2, 5] using .reduce().

// let sum = myNumber.reduce(function(acc, curr){
//         return acc + curr
// })
// console.log(sum);

// 17.	Find the largest number in [10, 25, 8, 15].

// let maxNumber = Math.max(...myNumber)

// console.log(maxNumber);


let myNumber = [5, 12, 8, 20, 15, 30]

let myMaxNumber = myNumber.reduce(function(max, num){
        return num > max ? num : max
       
})
// console.log(myMaxNumber);

// 18.	Merge two arrays and remove duplicates.

let myarray1 = [1, 2, 3, 4]
let myarray2 = [3, 4, 5, 6]

let merge = myarray1.concat(myarray2)
let removedupli = [...new Set(merge)]

// console.log(removedupli);

// 19.	Find words with more than 5 letters from ["apple", "banana", "kiwi", "strawberry"].

let checkLarge = ["apple", "banana", "kiwi", "strawberry"]

let myfruits= checkLarge.forEach(function(largest){
        if(largest.length > 5){
                // console.log(largest);
        }
})

// 20.	Sort an array of numbers in descending order

let mynum = [1, 3, 2, 5, 4, 7]

let sorted = mynum.sort().reverse()

// console.log(sorted);

let arr = [10, 30., 25, 15]

for (let i = arr.length - 1 ; i > 0; i--) {
        if (arr[i] !== arr.length - 1) {
                // console.log(arr[i]);
        }
}

let mylargenum =  [10, 30, 25, 15];

let largest = -Infinity
let secondLargest = -Infinity

for (const num of mylargenum) {
        if(num > largest){
                secondLargest = largest
                largest = num
        }
        else if(num > secondLargest && num != largest){
                secondLargest = num
        }
}
// console.log(secondLargest);

// 23.	Flatten a nested array like [1, [2, [3, 4]], 5] into [1, 2, 3, 4, 5].

let nested = [1, [2, [3, 4]], 5]

let flat = nested.flat(Infinity)

// console.log(flat);

let arr1 = [1, 2, 3, 4, 5]
let n = 2
let result = []

for(let i = 0; i < arr1.length; i+=n){
        result.push(arr1.slice(i, n))
}
// console.log(result);


function printMultiplicationTable(n) {
        let table = []
        for (var i = 1; i <= 10; i++) {
            table.push(`${n} * ${i} = ${n * i}`)
        }
      return table
    }

//     console.log(printMultiplicationTable(2));

function vowelsAndConsonents(s) {
        let vowels = "aeiouAEIOU"
        let consonent = ""

        for(let char of s){
                if (vowels.includes(char)) {
                        console.log(char);
                }else{
                        consonent += char
                }
        }

        for (const char of consonent) {
                console.log(char);
                
        }
}

// vowelsAndConsonents("javascriptloops")

function reverseString(s) {
        let reversedString = s.split("").reverse().join("")
        // console.log(reversedString);
        // console.log(typeof reversedString);
        
}
reverseString("hello")

function main(){
        let r = 2.6

        const PI = Math.PI;

        let area = PI * r * r;
        let perimeter = 2 * PI * r;

        // console.log(area);
        // console.log(perimeter);
}
main()