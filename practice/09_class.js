class Product{
    constructor(name, price){
        this.name = name
        this.price = price
    }

    displayProduct(){
        console.log(`Product : ${this.name}`);
        console.log(`Price : ${this.price.toFixed(2)}`);
    }

    calculateTotal(salesTax){
        return this.price + (this.price * salesTax);       
    }
}

const salesTax = 0.05;

let product1 = new Product("Shirt", 100);
let product2 = new Product("pant", 150.50);
let product3 = new Product("underware", 50.25);
product2.displayProduct()


const total = product2.calculateTotal(salesTax)
console.log(`Total Price (with Tax) : $${total.toFixed(2)}`);

