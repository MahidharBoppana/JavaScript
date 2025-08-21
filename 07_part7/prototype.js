let person1 = {
    userName : "Mahidhar",
    age : 20
}

let person2 = {
    userName : "Hitesh",
    __proto__ : person1
}
// console.log("Person Details ", person2.__proto__);


Object.setPrototypeOf(person2, person1)

// console.log("Person Details", Object.getPrototypeOf(person2), person2 );


Object.prototype.person1 = function() {
    console.log("I am Person 1");
}

let b = {
    name : "Mahihdhar",
    age : 20,
}

// b.person1()

function Animal(name) {
    this.name = name
}


Animal.prototype.makeSound = function(){
    console.log("Some Generic animal Sound");
}

const dog = new Animal("Buddy");

// dog.makeSound()

// console.log(dog.__proto__ === Animal.prototype);
// console.log(Animal.prototype.__proto__ === Object.prototype);
// console.log(Object.prototype.__proto__ === null);

//BOTH ARE SAME

// console.log(Object.getPrototypeOf(dog) === Animal.prototype);
// console.log(Object.getPrototypeOf(Animal.prototype) === Object.prototype);
// console.log(Object.getPrototypeOf(Object.prototype) === null);








