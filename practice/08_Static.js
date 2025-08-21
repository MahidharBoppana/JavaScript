class mathUtil {
    static PI = 3.141

    static getDiameter(radius){
        return radius * 2
    }

    static getCircumference(radius){
        return 2 * this.PI * radius;
    }

    static getArea(radius){
        return this.PI * radius * radius
    }
}

// console.log(mathUtil.PI);
// console.log(mathUtil.getDiameter(10));
// console.log(mathUtil.getCircumference(10));
// console.log(mathUtil.getArea(10));

class user {

    static userCount = 0;

    constructor(userName) {
        this.userName = userName;
        user.userCount++
    }

    static getUserCount(){
        console.log(`There are ${user.userCount} members Online`);
    }

    getUsers(){
        console.log(`Hello my name is ${this.userName}`);
        
    }
}

let user1 = new user("spoongbob")
let user2 = new user("patrick")
let user3 = new user("Mahidhar")
user1.getUsers()
user2.getUsers()
user3.getUsers()
user.getUserCount()