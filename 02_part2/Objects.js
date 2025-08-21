//Objects

const userName = {
    firstName : "Mahidhar",
    isLoggedIn : true,
    "last Name" : "Boppana",
}
// console.log(userName.firstName);
// console.log(userName);

userName.firstName = "Mr. M"
userName.middleName = "Babu"

// console.log(userName);

// console.log(userName.firstName);
// console.log(userName["last Name"]);

let today = new Date()
// console.log(today.getDate());

let heros = ["ironMan", "BatMan", "HUlk"]

// console.log(heros);
// console.log(heros[0]);
// heros[1] = "Thor"
// console.log(heros);




let person = {
    userName : "Mahidhar",
    age : 20,
    address : "VijayaWada",
}

// Object.keys(obj)	Returns an array of an object's keys	Object.keys(person)

// console.log(Object.keys(person));

// Object.values(obj)	Returns an array of an object's values	Object.values(person)

// console.log(Object.values(person));

// Object.entries(obj)	Returns an array of key-value pairs	Object.entries(person)

// console.log(Object.entries(person));

// Object.assign(target, source)	Copies properties from source to target object	Object.assign({}, obj1, obj2)

let student = {
    stdName : "Harsha",
    section : "B",
}

let parent = {
    parentName : "VenkataRatnam"
}

// console.log(Object.assign({},person, student, parent));

// Object.freeze(obj)	Prevents modification of properties	Object.freeze(person)

// Object.freeze(person)

// person.userName = "Josai"

// console.log(person);

// Object.seal(obj)	Allows property modification but prevents adding/removing	Object.seal(person)

Object.seal(person)

// person.userName = "Josai"
// person.lastName = "Boppana"
// delete person.age

// console.log(person);

// Object.hasOwnProperty(prop)	Checks if a property exists	person.hasOwnProperty("age")

let person1 = {
    userName : "Mahidhar",
    age : 20,
    address : "VijayaWada",
}


// console.log(person1.hasOwnProperty("userName"));

// delete obj.prop	Removes a property from an object	delete person.age

delete person1.address
// console.log(person1);
