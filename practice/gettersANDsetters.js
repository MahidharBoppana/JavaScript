class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    set width(newWidth){
        if (newWidth > 0) {
            return this._width = newWidth;
        }else{
            // console.error("width must be positive number");
        }
    }

    set height(newheight){
        if (newheight > 0) {
            return this._height = newheight;
        }else{
            // console.error("height must be positive number");
        }
    }

    get width(){
        return this._width
    }

    get height(){
        return this._height
    }
    
    get area(){
        return this._width * this._height
    }
}

const rectangle = new Rectangle(10, 10)
// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);


class Person {
    constructor(firstName, lastName, age) {
        this.firstName = firstName
        this.lastName = lastName
        this.age = age
    }

    set firstName(newFirstName){
        if (newFirstName.length > 0 && typeof newFirstName === "string") {
            return this._firstName = newFirstName
        } else {
            console.error("Lastname must be non empty string");
        }
    }

    set lastName(newLastName){
        if (newLastName.length > 0 && typeof newLastName === "string") {
            return this._lastName = newLastName
        } else {
            console.error("Lastname must be non empty string");   
        }
    }

    set age(newAge){
        if (typeof newAge === "number") {
            return this._age = newAge
        } else {
            console.error("age must be number");
        }
    }

    get firstName(){
        return this._firstName
    }

    get lastName(){
        return this._lastName
    }

    get age(){
        return this._age
    }

    get fullName(){
        return this._firstName + " " + this._lastName
    }
}

const person1 = new Person("spongbob", "squarepants", 20)
console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.fullName);
console.log(person1.age);

