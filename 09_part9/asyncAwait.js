function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject({name: "Mahidhar", url: "https://Google.com"})
        }, 3000);
    })
}

async function getData() {
    try {
        console.log("Fetching data....");
        let data = await fetchData();
        console.log("Data Fetched", data);
        console.log("data successFully Fetched");
    } catch (error) {
        console.error("Fetching Data Failed", error);
    }
}
// getData()

function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("fetching User Data...")
        }, 2000);
    })
}

function fetchPostData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Fetching Post Data..")
        }, 5000);
    })
}

async function getAllData() {
    try {
        console.log("fetching Data Please Wait...");
        // let userData = await fetchUserData();
        // let postData = await fetchPostData();
        let [userData, postData] = await Promise.all([fetchUserData(), fetchPostData()])
        console.log(userData);
        console.log(postData);
        console.log("Data fetched successfully...!");
    } catch (error) {
        console.error("Fetching Data Failed...");
    }
}
// getAllData()


function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("3s passed")
        }, ms);
    })
}

async function runTimer() {
    console.log("wait...");
    
    console.log(await delay(3000));    
}
// runTimer();


function unstableApiCall() {
    return new Promise((resolve, reject) => {
        if (Math.random() > 0.7) {
            resolve("success");
        }else{
            reject("Error")
        }
    })
}

async function retry(maxTries) {
    for (let i = 1; i <= maxTries; i++) {
        try {
            let result = await unstableApiCall();
            console.log(result);
        } catch (error) {
            console.log(`Attempted ${i} Failed`);
           if (i === maxTries) {
            throw new Error("All Attempts");
            
           } 
        }
    }
}
retry(3).then(console.log);
