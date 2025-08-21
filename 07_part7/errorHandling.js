function divison(a, b) {
  try{
    if(b === 0) throw new Error("Division by 0 is not happpen")
        return a / b
  }catch(error){
    console.error(error.message);
  }
}

// console.log(divison(10, 2));

function stringValidate(input) {
    try{
        if(typeof input !== 'string'){
            throw new Error("Invalid string..")
        }else{
            return input
        }
    }catch(error){
        console.error(error.message);
    }
}

// console.log(stringValidate("mahidhar"));
