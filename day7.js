
function Person(name, age) {
  this.name = name;
  this.age = age;

  this.greet = function () {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  };
}


let person1 = new Person("Alice", 25);
let person2 = new Person("Bob", 30);
let person3 = new Person("Charlie", 22);

console.log(person1.greet());
console.log(person2.greet());
console.log(person3.greet());

console.log("------------------------------------------------");

function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;

  this.displayDetails = function () {
    return `${this.brand} ${this.model} (${this.year})`;
  };

  this.calculateAge = function () {
    let currentYear = new Date().getFullYear();
    return currentYear - this.year;
  };
}
function BankAccount(accountNumber, balance) {
  this.accountNumber = accountNumber;
  this.balance = balance;

  this.deposit = function(amount) {
    this.balance += amount;
    console.log(`Deposited $${amount}. New balance: $${this.balance}`);
  };

  this.withdraw = function(amount) {
    if (amount > this.balance) {
      console.log("Insufficient funds!");
    } else {
      this.balance -= amount;
      console.log(`Withdrew $${amount}. Remaining balance: $${this.balance}`);
    }
  };
}
let account1 = new BankAccount(12345, 500);
account1.deposit(200);
account1.withdraw(100);

function Book(title, author, price) {
  this.title = title;
  this.author = author;
  this.price = price;
}

let books = [
  new Book("Book A", "Author X", 250),
  new Book("Book B", "Author Y", 150),
  new Book("Book C", "Author Z", 300)
];


let expensiveBooks = books.filter(book => book.price > 200);
console.log("Books with price > 200:", expensiveBooks);
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}

Employee.prototype.showDetails = function() {
  console.log(`Employee: ${this.name}, Salary: ${this.salary}`);
};

function Manager(name, salary, department) {
  Employee.call(this, name, salary); // Inherit properties
  this.department = department;
}

Manager.prototype = Object.create(Employee.prototype);
Manager.prototype.constructor = Manager;

Manager.prototype.showDepartment = function() {
  console.log(`Manager of ${this.department} department`);
};


let mgr = new Manager("Arjun", 80000, "IT");
mgr.showDetails();
mgr.showDepartment();
function ShoppingCart() {
  this.products = [];

  this.addProduct = function(product) {
    this.products.push(product);
    console.log(`${product} added to cart`);
  };

  this.removeProduct = function(product) {
    let index = this.products.indexOf(product);
    if (index !== -1) {
      this.products.splice(index, 1);
      console.log(`${product} removed from cart`);
    } else {
      console.log(`${product} not found in cart`);
    }
  };

  this.calculateTotal = function() {
    return this.products.reduce((total, p) => total + p.price, 0);
  };
}


let cart = new ShoppingCart();
let item1 = { name: "Laptop", price: 50000 };
let item2 = { name: "Mouse", price: 500 };

cart.addProduct(item1);
cart.addProduct(item2);
console.log("Total Price:", cart.calculateTotal());
cart.removeProduct(item2);
console.log("Total Price after removal:", cart.calculateTotal());
function createBook(title, author, price) {
 
  return new Book(title, author, price);
}


let myBook = createBook("JavaScript Guide", "Nithya", 400);
console.log(myBook);