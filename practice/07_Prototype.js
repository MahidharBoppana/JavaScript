let Person = {
  Name: "Mahidhar",
};

let client = {
  Name: "Harsha",
  role: "Mulesoft",
  // __proto__ : Person,
};

// console.log(`Details ${JSON.stringify(client.__proto__)}`);
// console.log("Details", client.__proto__);

Object.setPrototypeOf(client, Person);
// console.log(Object.getPrototypeOf(client));

let myName = "Mahidhar     ";

String.prototype.trueLength = function () {
  return this.trim().length;
};

// console.log(myName.trueLength());

function Pperson(name, age) {
  this.name = name;
  this.age = age;
}

Pperson.prototype.greet = function () {
  return `Hii I am ${this.name} and I am ${this.age} years old.`;
};

function student(name, age, grade) {
  Pperson.call(this, name, age);
  this.grade = grade;
}

student.prototype = Object.create(Pperson.prototype);
student.prototype.constructor = student;

let student1 = new student("Alice", 19, 8.22);
let Person1 = new Pperson("Mahidhar", 20);

// console.log(student1);
// console.log(Person1.greet());

function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  return `The ${this.name} is speaking..`;
};

function dog(name, breed, sound) {
  Animal.call(this, name);
  this.breed = breed;
  this.sound = sound;
}

dog.Person = Object.create(Animal.prototype);
dog.prototype.constructor = dog;

dog.prototype.bark = function () {
  return `The ${this.name} is the ${this.breed} making a sound of ${this.sound}`;
};

// let mydog = new dog("jhonny", "Labder", "Bark Bark..")
// let myAnimal = new Animal("Buffalo")

// console.log(mydog.bark());
// console.log(myAnimal.speak());

function Animal1(name) {
  this.name = name;
}

Animal1.prototype.makeSound = function () {
  console.log(`${this.name} makes sound`);
};

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

Dog.prototype = Object.create(Animal1.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.Bark = function () {
  console.log(`${this.name} barks! woof!`);
};

let mydog = new Dog("Buddy", "Labrador");
mydog.Bark();

function shape(color) {
  this.color = color;
}

shape.prototype.getColor = function () {
  console.log(`${this.color}`);
};
function rectangle(width, height, color) {
  shape.call(this, color);
  this.width = width;
  this.height = height;
}

rectangle.prototype = Object.create(shape.prototype);
rectangle.prototype.constructor = rectangle;

rectangle.prototype.getArea = function () {
  console.log(this.width * this.height, this.color);
};

let Area = new rectangle(20, 20, "red");
Area.getArea();
