let car = {
    make : "Toyota",
    model : "corrola",

    start : function (){
        return `${this.make} is a car from the ${this.model} model`
    }
}
// console.log(car.start());

function vehicle(make, model){
    this.make = make
    this.model = model

    this.newVehicle = function(type){
        this.type = type
        return `${this.type}`
    }
}


let vehOne = new vehicle("toyota", "comry");
let vehTwo =  new vehicle("tata", "corrola")
// console.log(vehOne);
// vehTwo.newVehicle("tata")
// console.log(vehTwo);

function Animal(type, sound){
    this.type = type
    this.sound = sound
}

Animal.prototype.speak = function(){
    return `${this.type} is making a sound of ${this.sound}`
}

let dog = new Animal("Dog", "Bow Bow....")
// console.log(dog.speak());

// console.log(dog);

Array.prototype.Mahidhar = function(){
    return `Current Command ${this}`
}

let myArray = [1, 2, 3, 4]
// console.log(myArray.Mahidhar());

class Vehicle{
    constructor(make, model){
        this.make = make
        this.model = model
    }

        start() {
            return `The ${this.model} is made by ${this.make}`
        }
}

class myCar extends Vehicle{
    drive(){
        return `${this.make} : This is an inheritence example`
    }
}

let car1 = new myCar("Tata", "Comry");
// console.log(car1.drive());
let myVehicle = new Vehicle("Tata", "corrola");
// console.log(myVehicle.start());



class MyVehicle{
    constructor(make, model){
        this.make = make
        this.model = model
    }

    getDetails(){
        return `The Details are: it is the ${this.model} and is of ${this.make}`
    }
    move(){
        return `${this.make} is moving...`
    }

    static IsMyVehicle(obj){
        return obj instanceof MyVehicle
    }
}

class MyCar extends MyVehicle{
    constructor(model, make){
        super(model,make);
    }
    startEngine(){
        return `The ${this.model} is Started...`
    }
    move(){
        return `${this.make} is moving...`
    }
}

// let MyVehicle1 = new MyVehicle("Tata", "Corrola")
// console.log(MyVehicle1.getDetails());
// console.log(MyVehicle1.move());
// console.log(MyVehicle.IsMyVehicle(MyVehicle1));

// let MyCar1 = new MyCar("Toyota", "Comry")
// console.log(MyCar1.startEngine());
// console.log(MyCar1.move());
// console.log(MyCar1.getDetails());
// console.log(MyVehicle.IsMyVehicle({}));


class BankAccount{
    #balance = 0

    constructor(initialBalnce = 0){
        if (typeof initialBalnce !== 'number' && initialBalnce < 0) {
            throw new Error("Initial balance must be a non-negative number.");
        }
        this.#balance = initialBalnce
    }

    deposit(amount){
        if (typeof amount !== 'number' && amount <= 0) {
            console.log("Amount must be more than 1 rupee..");
        }else{
            this.#balance += amount
            console.log(`Deposited: ${amount}`);
        }
    }

    withDraw(amount){
        if (typeof amount !== 'number' && amount <= 0) {
            console.log("Entered Value must positive");
        }
        if (amount > this.#balance) {
            console.log("Entered Amount Greter Than Balance");
            return;
        }
        this.#balance -= amount
        console.log(`Withdrawel amount: ${amount}`);
        
    }

    get balance(){
        return this.#balance
    }

    set balance(Value){
        if (typeof Value !== 'number' && Value < 0) {
            console.log("Entered Value must be positive.");
        }
        this.#balance = Value
    }
}

let account = new BankAccount(100)
// console.log(account.balance);
// account.deposit(500)
// account.withDraw(300)
// console.log(account.balance);

class Book {
    constructor(title, author, isbn) {
        this.title = title
        this.author = author
        this.isbn = isbn

        if (!title || !author || !isbn) {
            throw new Error("All book details must be provided.");
        }
    }
}

class Laibrary {
    constructor() {
        this.books = []
    }

    addBook(book){
        if (!book instanceof Book) {
            throw new Error("book Must be Instance of Book");
        }

        let exist = this.book.some(b => b.isbn === this.books.isbn)
        if (exist) {
            console.log("Book with this ISBN is already exist.");
        }

        this.book.push(this.books)
        console.log(`Book Added : ${book.title}`);
    }

    removeBook(isbn){
        let index = this.books.findIndex(b => b.isbn === isbn)

        if (index === -1) {
            console.log("Book not Found");
        }

        let removed = this.books.splice(index, 1)
        console.log(`Book "${removed[0].title}" removed.`);   
    }

    get totalBooks(){
        return this.books.length
    }

    set resetLiabrary(newLaibarary){
        if (!Array.isArray(newLaibarary)) {
            throw new Error("Provide an array of Book instances.");     
        }
        this.books = newLaibarary
    }

    listBooks() {
        if (this.books.length === 0) {
          console.log("Library is empty.");
          return;
        }
        console.log("📚 Library Books:");
        this.books.forEach(book =>
          console.log(`- ${book.title} by ${book.author} (ISBN: ${book.isbn})`)
        );
      }
}
