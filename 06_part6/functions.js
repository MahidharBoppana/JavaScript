function maketea(typeOfTea) {
    return `Making ${typeOfTea}`
}
let teaOrder = maketea("Green Tea")
// console.log(teaOrder);

function orderTea(teaType) {
    function confirmOrder() {
        return `Order Confirmed From Chaii`
    }
    return confirmOrder()
}
// console.log(orderTea());

const calculateTotal = (price, quantity) =>{
    return price * quantity
}
let totalCost = calculateTotal(499, 100)
// console.log(totalCost);

function makeTea(typeOfTea) {
    return `Making Tea : ${typeOfTea}`
}

function proccesedTea(teaFunction) {
    return teaFunction("earl Grey")
}

let Order = proccesedTea(makeTea)
// console.log(Order);

function createTeaMaker() {
    return function (teaType) {
        return `making ${teaType}`
    }
}
let teaMaker = createTeaMaker()
// console.log(teaMaker());



function stringToNumber(input) {
    let num = Number(input)
    if (num !== input) {
        return "Not a Number"
    }
    else{
        return num
    }
}

// console.log(stringToNumber(43));

function flipBoolean(input){
    return input = !Boolean 
}
console.log(flipBoolean(true));



