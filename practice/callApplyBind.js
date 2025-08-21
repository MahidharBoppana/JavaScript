let person = {
    name : "Mahidhar",
    introduce () {
        console.log(`hii my name is ${this.name}`);  
    }
}

let boundIntroduce = person.introduce.bind(person);
boundIntroduce()

function introduce() {
    console.log(`hii my name is ${this.name}`);   
}

let Person1 = {name : "Alice"}
let Person2 = {name : "Bob"}

introduce.call(Person1)
introduce.call(Person2)

function sum(a, b) {
    return (a + b) * this.multiplier
}

let context1 = {multiplier: 2}
let context2 = {multiplier : 4}

console.log(sum.apply(context1, [2,2]));


