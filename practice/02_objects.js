// Objects

// let person = {
//     name : "Mahidhar",
//     age : 20,
//     city : "Vijayawada", 
//     greet : function(){
//         return `Hello, my name is ${this.name}`
//     }
// }

// console.log(person.greet());


// person.email = "fswd2004@gmail.com"
// person.city = "NewYork"
// console.log(person);
// console.log(person.age);
// console.log(person["age"]);
// delete person.email
// console.log(person);

// let student = {
//     name : "Mahidhar",
//     Marks : {
//         math : 70,
//         science : 90,
//         english : 80,
//     }
// }

// console.log(student.Marks.science);

/*
1.	Create an object representing a car
o	Properties: brand, model, year, color
o	Method: start() → logs "The car is starting..."
*/

let car = {
    brand : "toyota",
    model : "cramy",
    year : 2022,
    color : "Blue",

    start : function(){
        console.log("The car is starting...");
    }
}

// car.start();

/*
2.	Write a method inside an object that returns a greeting
o	Object: person
o	Properties: name, age
o	Method: greet() → returns "Hello, my name is [name] and I am [age] years old."
*/

let person1 = {
    name : "Mahidhar",
    age : 20,
    email : "fswd2004@gmail.com",
    greet : function(){
        // console.log(`Hello, my name is ${person1.name} and I am ${person1.age} years old.`);
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`
    }
}

// console.log(person1.greet());

/*
3.	Delete a property from an object
o	Remove the email property from a user object.
*/

// delete person1.email
// console.log(person1);
/*
4.	Check if a property exists in an object
o	Use hasOwnProperty() to check if a product object has a price property.
*/

let product ={
    price : 100
}

// console.log(product.hasOwnProperty("price"));

/*
5.	Loop through an object and log each key-value pair
o	Use Object.keys(), Object.values(), or Object.entries().
*/



for (const [key, value] of Object.entries(person1)) {
//   console.log(`${key} : ${value}`);
}
for (const key in person1) {
//    console.log(`${key} : ${person1[key]}`);
}

/*
6.	Merge two objects using Object.assign()
o	Create person1 and person2, then merge them into a new object.
*/

let person2 = {
    Name : "Harsha",
    age : 21
}

let merge = Object.assign({}, person1, person2)
// console.log(merge);

/*
7.	Prevent modifications to an object
o	Use Object.freeze() to make a settings object immutable.
*/

Object.freeze(person2)

/*
8.	Convert an object into an array of key-value pairs
o	Use Object.entries() on a student object.
*/

let student = {
    name : "vishnu",
    age : 19,
    address : "Kadapa",
}

let studentArray = Object.entries(student)
// console.log(studentArray);

/*
9.	Store a collection of books using an array of objects
o	Each object should have title, author, year, and isAvailable.
o	Write a function to find books published after 2010.
*/

const books = [
    { title: "The Silent Patient", author: "Alex Michaelides", year: 2019, isAvailable: true },
    { title: "Atomic Habits", author: "James Clear", year: 2018, isAvailable: false },
    { title: "The Alchemist", author: "Paulo Coelho", year: 1988, isAvailable: true },
    { title: "The Midnight Library", author: "Matt Haig", year: 2020, isAvailable: true },
    { title: "Deep Work", author: "Cal Newport", year: 2016, isAvailable: false }
];

function findRecentBooks(booksArray, Year){
    return booksArray.filter(function(book, year){
        return book.year > Year
    })
}

let recentBooks = findRecentBooks(books, 2010)
// console.log(recentBooks);

/*
10.	Create a shopping cart system using objects
•	Each product has name, price, quantity.
•	Create a method to calculate the total price of all items in the cart.
*/

let shoppingCart = {
    product : [
        {name : "Laptop", price :100, quantity : 2}, 
        {name : "Mobile", price :150, quantity : 3}, 
        {name : "Charger", price :200, quantity : 4}, 
    ],

    getTotalPrice : function(){
       return this.product.reduce(function(total, product){
            return total + product.price * product.quantity
        }, 0)
    }
}
//  console.log(shoppingCart.getTotalPrice());
 

let shoppingcart = {
    product : [],

    addItem : function(name, price, quantity){
        this.product.push({name, price, quantity})
    },

    getTotalPrice : function(){
      return this.product.reduce(function(total, product){
            return total + product.price * product.quantity
        }, 0)
    }
}

shoppingcart.addItem("LapTop", 20000, 1)
shoppingcart.addItem("Mobile", 10000, 2)
shoppingcart.addItem("Charger", 1000, 2)

// console.log(`Total Price : ${shoppingcart.getTotalPrice()}`);

/*
11.	Filter employees based on salary using Object.values()
•	Given an employees object, return employees earning above $50,000.
*/

const employees = {
    emp1: { name: "Alice", salary: 60000 },
    emp2: { name: "Bob", salary: 45000 },
    emp3: { name: "Charlie", salary: 70000 },
    emp4: { name: "David", salary: 50000 },
    emp5: { name: "Eve", salary: 80000 }
};

const highEarners = Object.values(employees).filter(function(employe){
    return employe.salary > 50000
})

// console.log(highEarners);

const employee = {
    emp1: { name: "Alice", salary: 60000 },
    emp2: { name: "Bob", salary: 45000 },
    emp3: { name: "Charlie", salary: 70000 },
    emp4: { name: "David", salary: 50000 },
    emp5: { name: "Eve", salary: 80000 }
};

const json = JSON.stringify(employee)
console.log(json);

const jsonparse = JSON.parse(json)
console.log(jsonparse);
