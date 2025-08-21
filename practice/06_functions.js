function greet(name) {
  return `Hello ${name}`;
}

// console.log(greet("Mahidhar"));

function convertToSeconds(minutes) {
  return minutes * 60;
}
// console.log(convertToSeconds(5));

function findMax(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}
// console.log(findMax(10, 20));

function isEvenOdd(num) {
  if (num % 2 === 0) {
    return "even";
  } else {
    return "odd";
  }
}
// console.log(isEvenOdd(7));

function fizzBuzz(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "FizzBuzz";
  } else if (num % 3 === 0) {
    return "Fizz";
  } else if (num % 5 === 0) {
    return "Buzz";
  } else {
    return num;
  }
}
// console.log(fizzBuzz(15));

// function createBankAccount() {
//   let balance = 0;
//   return {
//     deposit(amount) {
//       if (amount > 0) {
//         balance = balance + amount;
//         return `Deposited Amount ${amount}, Total Account Balance ${balance}`;
//       } else {
//         return `Failed To Deposit Amount.`;
//       }
//     },
//     withdraw() {
//       if (amount > 0 && amount <= balance) {
//         balance = balance - amount;
//         return `Withdraw Amount ${amount}, Remaining Balance ${balance}`;
//       } else {
//         return `Failed To Withdraw amount.`;
//       }
//     },
//     getbalance() {
//       return `Balance in Your Account ${balance}`;
//     },
//   };
// }

// let myAccount = createBankAccount();
// console.log(myAccount.deposit(10000));
// console.log(myAccount.getbalance());

// function mostFrequentNumber(arr) {
//   let frequentMap = {};
//   let maxCount = 0;
//   let mostFrequent;

//   for (const num of arr) {
//     if (frequentMap[num] === undefined) {
//       frequentMap[num] = 1;
//     } else {
//       frequentMap[num] += 1;
//     }

//     if (frequentMap[num] > maxCount) {
//       maxCount = frequentMap[num];
//       mostFrequent = num;
//     }
//   }
//   return [mostFrequent, maxCount, frequentMap]
// }
// console.log(mostFrequentNumber([3, 3, 2, 1, 3, 2, 4, 2, 2]));

function mostFrequentNumber(arr) {
  let frequentNumber = {};
  let maxCount = 0;
  let mostFrequent;

  for (const num of arr) {
    frequentNumber[num] = (frequentNumber[num] || 0) + 1;

    if (frequentNumber[num] > maxCount) {
      maxCount = frequentNumber[num];
      mostFrequent = num;
    }
  }
  return [mostFrequent, maxCount, frequentNumber];
}
// console.log(mostFrequentNumber([1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6]));

function createaTipCalculator(tipPercentage) {
  return function (billAmount) {
    let tip = billAmount * tipPercentage;
    return billAmount + tip;
  };
}

let tipCalculater = createaTipCalculator(0.15)

let finalAmount = tipCalculater(100)

console.log(`Final Amount : ${finalAmount}` );

// function tipCalculater(billAmount, tipPercentage) {
//   let tip = billAmount * tipPercentage;
//   return billAmount + tip;
// }

// console.log(tipCalculater(100, 0.15));

function isValidPassword(password) {
  let num = /\d/;
  let upperCase = /[A-Z]/;

  if (password.length >= 8 && num.test(password) && upperCase.test(password)) {
    return true;
  } else {
    return false;
  }
}

console.log(isValidPassword("mAhidhar1"));

function createBankAccount() {
  let balance = 0;

  return {
    deposit(amount) {
      if (amount > 0) {
        balance = balance + amount;
        return `Amount Deposited ${amount}, your account balance ${balance}`;
      } else {
        return `Failed to deposit ${amount}`;
      }
    },

    withdraw(amount) {
      if (balance > amount && amount > 0) {
        balance = balance - amount;
        return `Your Amount ${amount} Is Debited From Your Account. Your Balance ${balance}`;
      } else {
        return `Failed To Withdraw Amount ${amount}`;
      }
    },

    getBalance() {
      return `Your Account Balance ${balance}`;
    },
  };
}

let myAccount = createBankAccount();

console.log(myAccount.deposit(10000));
console.log(myAccount.getBalance());
console.log(myAccount.withdraw(2500));
console.log(myAccount.getBalance());

function convertTemperature(temperature, unit) {
  if (unit === "C") {
    return (temperature * 9) / 5 + 32;
  } else if (unit === "F") {
    return ((temperature - 32) * 5) / 9;
  } else {
    return "Invalid Unit";
  }
}

console.log(convertTemperature(32, "C"));
console.log(convertTemperature(100, "F"));
console.log(convertTemperature(100, "d"));

function createShoppingCart() {
  let cart = [];
  return {
    addItem(name, price) {
      cart.push({ name, price });
      console.log(`${name} Added To Cart`);
    },
    removeItem(name) {
      const index = cart.findIndex((item) => item.name === name);
      if (index !== -1) {
        cart.splice(index, 1);
        console.log(`${name} Removed From The Cart`);
      } else {
        console.log("Item Not Found In The Cart");
      }
    },
    getTotal() {
      let total = cart.reduce((total, item) => total + item.price, 0);
      console.log(`Total Cart Value : ${total}`);
    },
  };
}

const myCart = createShoppingCart();
// myCart.addItem("Mobile", 20000);
// myCart.addItem("LapTop", 60000);
// myCart.getTotal();
// myCart.removeItem("Mobile");
// myCart.getTotal();


function sum(callback, x, y, a, b) {
  let result = x + y;
  let sub = a - b 
  callback(result,sub)
}

function displayConsole(result, sub) {
 console.log(result);
 console.log(sub);
 
}

// sum(displayConsole, 2, 4, 2,2)


let numbers = [1,2,3,4,5]

numbers.forEach(double)
numbers.forEach(display);

function double(element, index, array) {
  array[index] = element * 2
}

function display(element) {
  console.log(element);
}

let names = ["mahidhar", "akash", "shashank", "harsha"]

names.forEach(function (element, index, arr) {
  console.log(arr[index] = element.charAt(0).toUpperCase() + element.slice(1));
})