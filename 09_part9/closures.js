function createCounter() {
  let count = 0;
  return function () {
    return ++count;
  };
}

let counter = createCounter();
// console.log(counter());
// console.log(counter());
// console.log(counter());

function greetUser(name) {
  return function () {
    return `hii, my name is ${name}`;
  };
}

let greetMahidhar = greetUser("Mahidhar");
// console.log(greetMahidhar());

function makeMultiplier(n) {
  return function (x) {
    return n * x;
  };
}

let double = makeMultiplier(2);
// console.log(double(5));

function createMemory() {
  let memory = [];
  return function (value) {
    memory.push(value);
    if (memory.length > 3) {
      memory.shift();
    }
    return [...memory];
  };
}

let remember = createMemory();
// console.log(remember(1));
// console.log(remember(2));
// console.log(remember(3));
// console.log(remember(4));
// console.log(remember(5));
// console.log(remember(6));

function createBankAccount() {
  let balance = 0;

  return {
    deposite(amount) {
      if (amount >= 0) {
        balance = amount + balance;
        console.log(balance);
      }
    },

    withdraw(amount) {
      if ((amount >= 0) & (amount <= balance)) {
        balance = balance - amount;
        console.log(balance);
      }
    },

    getBalance() {
      console.log(balance);
    },
  };
}

let myAmount = createBankAccount();
// myAmount.deposite(100)
// myAmount.withdraw(50)
// myAmount.getBalance()
