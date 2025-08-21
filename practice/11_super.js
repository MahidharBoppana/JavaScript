class Animal{
    constructor(name, age){
        this.name = name
        this.age = age
    }

    move(speed){
        console.log(`The ${this.name} moves at speed of ${speed}km/h`);
    }
}

class Rabbit extends Animal{
    constructor(name, age, runSpeed){
        super(name, age);
        this.runSpeed = runSpeed;
    }

    run(){
        console.log(`The ${this.name} is runnig`);
        super.move(this.runSpeed)
    }
}

class Fish extends Animal{
    constructor(name, age, swimSpeed){
        super(name, age);
        this.swimSpeed = swimSpeed;
    }

    swim(){
        console.log(`The ${this.name} is swimming`);
        super.move(this.swimSpeed)
    }
}

class Hawk extends Animal{
    constructor(name, age, flySpeed){
        super(name, age);
        this.flySpeed = flySpeed;
    }

    fly(){
        console.log(`The ${this.name} is flying`);
        super.move(this.flySpeed)
    }
}

let rabbit = new Rabbit("rabbit", 1, 25);
let fish = new Fish("fish", 2, 12);
let hawk = new Hawk("hawk", 3, 50);

console.log(hawk.name);
console.log(hawk.age);
hawk.fly()
