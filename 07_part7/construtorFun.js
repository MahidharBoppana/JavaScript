function userAuthentication(userName, Email, passWord){
    this.userName = userName;
    this.Email = Email;
    this.passWord = passWord;
}

let user1 = new userAuthentication("Mahidhar Boppana", "mahidharboppana@gmail.com", "Mahidhar@2004");

// console.log(user1);

function Animal(type, sound) {
    this.type = type;
    this.sound = sound;
}

Animal.prototype.makeSound = function(){
    return `${this.type} makes a sound  ${this.sound}`
}

const dog = new Animal("dog", "Bow Bow...")

// console.log(dog.makeSound());

function drink(name){
    if (!new.target) {
        throw new Error("The object to created with new Keyword");
    }
    this.name = name
}

let ThumbsUp = new drink("ThumbsUp");
let CocoCola =  drink("CocoCola")
console.log(ThumbsUp);
console.log(CocoCola);



