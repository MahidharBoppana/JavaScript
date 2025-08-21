
// let teaFlavors = ["Green Tea", "ooLong Tea", "Ginger Tea"]

// const firstTea = teaFlavors[0]

// console.log(firstTea);

// let teas = new Array("Green Tea", "ooLong Tea", "Ginger Tea")

// const first = teas[0]

// console.log(first);

// // let cities = ["London", "Tokyo", "New York", "paris"]

// const favoriteCity = cities[2]

// console.log(favoriteCity);

// let teaTypes = ["Herbal Tea", "White Tea", "Masala Tea"]

// console.log(teaTypes);

// teaTypes[1] = "Jasmine Tea"

// const changedArray = teaTypes

// console.log(changedArray);

// console.log(teaTypes);

// let citiesVisited = ["mumbai", "Sydney"]

// citiesVisited[citiesVisited.length] = "Berlin"

// citiesVisited.push("Berlin")

// console.log(citiesVisited);

// let teaOrders = ["chai", "Iced Tea", "Matcha", "earl Tea"]

// const lastOrder = teaOrders.pop();

// console.log(teaOrders);

// console.log(lastOrder);

// let popularTeas = ["green Tea", "oolong Tea", "chai"]

// const softCopyTeas = popularTeas

// popularTeas.pop()

// console.log(softCopyTeas);
// console.log(popularTeas);

// let topCities = ["mumbai", "Tokyo", "Singapore"]

// // let hardCopy = [...topCities]

// let hardCopy = topCities.slice()

// topCities.pop()

// console.log(topCities);

// console.log(hardCopy);

// let europeanCities = ["paris", "Rome"]
// let asianCities = ["Tokyo", "Bangkok"]

/*
let worldCities = europeanCities + asianCities;

console.log(worldCities);      --->This is not a good way to merge,     Because it is giving a seperate merged array and it is changing it to string.
console.log(typeof worldCities);
*/

/*
let worldCities = [europeanCities, asianCities]
console.log(worldCities);   -->This is the way of merging an array, but it is also not good to merge because it returned an 2 dimensional array 
console.log(typeof worldCities);
*/

/*
let worldCities = europeanCities.concat(asianCities)
console.log(worldCities); --> it is a good and efficient way of merging an array
*/

// let teaMenu = ["masala chai", "oolong Tea", "green tea", "earl grey"]

// let menuLength = teaMenu.length

// console.log(menuLength);


// let teaMenu = ["masala chai", "oolong Tea", "green tea", "earl grey"]

// let isoolongTeaExist = teaMenu.includes("oolong Tea")

// console.log(isoolongTeaExist);


// Adding & Removing Elements

// push(item)	Adds an item to the end of the array.

// let fruits = ["Orange", "kiwi", "Apple", "Bannana"]

// fruits.push("Black Berry", "Berry", "Green Apple")

// console.log(fruits);

// pop()	Removes the last item from the array.

// fruits.pop()
// fruits.pop()
// console.log(fruits);

// unshift(item)	Adds an item to the beginning of the array.

// fruits.unshift("Black Berry", "Green apple")

// console.log(fruits);

// shift()	Removes the first item from the array.

// fruits.shift()

// console.log(fruits);

// splice(index, deleteCount, item1, item2, …)	Adds or removes elements at a specific index.

let fruits = ["Orange", "kiwi", "Apple", "Bannana"]

// fruits.splice(1, 2, "Black Berry", "GreeN apple")
// console.log(fruits);

// slice(start, end)	Returns a copy of a portion of the array.

// let sliced = fruits.slice(1, 3)
// console.log(sliced);
