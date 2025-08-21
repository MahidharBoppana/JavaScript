function delayReslove() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Executing after 2s");
    }, 3000);
  });
}

// delayReslove().then((msg) => console.log(msg));

function fakeApiCall() {
  return new Promise((resolve, reject) => {
    let success = Math.random() > 0.3;
    setTimeout(() => {
      if (success) {
        resolve("Data Fetched Successfully");
      } else {
        reject("Data Fetching Failed");
      }
    }, 3000);
  });
}

fakeApiCall()
  .then((data) => console.log(data))
  .catch((error) => console.error(error));

function getUser() {
  return Promise.resolve({ id: 1, name: "Alice" });
}

function transform(user) {
  return Promise.resolve(`user : ${user.name}`);
}

getUser().then(transform).then(console.log);

let p1 = Promise.resolve("One");
let p2 = Promise.resolve("Two");
let p3 = Promise.resolve("Three");

Promise.all([p1, p2, p3]).then((values) => console.log(values));
