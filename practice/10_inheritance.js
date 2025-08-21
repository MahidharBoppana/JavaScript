class Animal {
    alive = true
    
    eat(){
        console.log(`The ${this.name} is eating`);
    }

    sleep(){
        console.log(`The ${this.name} is sleeping`);
    }
}

class Rabbit extends Animal{
    name = "rabbit";

    run(){
        console.log(`The ${this.name} is running`);
    }
}

class Fish extends Animal{
    name = "fish"

    swim(){
        console.log(`The ${this.name} is swimming`);
    }
}

class Hawk extends Animal{
    name = "hawk"

    fly(){
        console.log(`The ${this.name} is flying`);
    }
}

let rabbit = new Rabbit();
let fish = new Fish()
let hawk = new Hawk()

console.log(hawk.alive);
hawk.eat()
hawk.sleep()
hawk.fly()