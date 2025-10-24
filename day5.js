
function sayHello() {
  console.log("Hello, World!");
}
sayHello();


function cube(num) {
  return num ** 3;
}
console.log("Cube of 3:", cube(3));


function isEvenOrOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log("7 is:", isEvenOrOdd(7));


function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5));

function sum(a, b) {
  return a + b;
}
console.log("Sum of 5 and 10:", sum(5, 10));



function largestOfThree(a, b, c) {
  return Math.max(a, b, c);
}
console.log("Largest of (4, 9, 2):", largestOfThree(4, 9, 2));



function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}
console.log("'madam' is palindrome:", isPalindrome("madam"));


function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}
console.log("25°C in Fahrenheit:", celsiusToFahrenheit(25));


function simpleInterest(principal, rate, time) {
  return (principal * rate * time) / 100;
}
console.log("Simple Interest:", simpleInterest(1000, 5, 2));



function reverseArray(arr) {
  return arr.reverse();
}
console.log("Reversed [1, 2, 3, 4]:", reverseArray([1, 2, 3, 4]));



function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}
console.log("Vowels in 'Hello World':", countVowels("Hello World"));


const doubleArray = arr => arr.map(num => num * 2);
console.log("Doubled [1, 2, 3]:", doubleArray([1, 2, 3]));


function executeCallback(callback) {
  callback();
}
executeCallback(() => console.log("Callback function executed!"));


function calculateTotal(cart) {
  let total = 0;
  for (let item of cart) {
    total += item.price * item.quantity;
  }
  return total;
}
const cart = [
  { name: "Apple", price: 2, quantity: 3 },
  { name: "Orange", price: 1.5, quantity: 4 }
];
console.log("Total Price:", calculateTotal(cart));
