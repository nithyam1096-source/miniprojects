
let students = ["Ananya", "Rahul", "Meera", "Karan", "Aditi"];
console.log("Initial Students:", students);

students.push("Sneha");
console.log("After push:", students);

students.pop();
console.log("After pop:", students);

let upperCaseStudents = students.map(name => name.toUpperCase());
console.log("Uppercase Names:", upperCaseStudents);


let aStudents = students.filter(name => name.startsWith("A"));
console.log('Names starting with "A":', aStudents);


console.log("All Student Names:");
students.forEach(name => console.log(name));


let book = {
  title: "The Alchemist",
  author: "Paulo Coelho",
  price: 499
};
console.log("Book Object:", book);


let keys = Object.keys(book);
console.log("Book Properties:", keys);


let values = Object.values(book);
console.log("Book Values:", values);

book.genre = "Fiction";
console.log("After adding genre:", book);

delete book.price;
console.log("After deleting price:", book);

let publisher = {
  name: "HarperCollins",
  year: 1988
};
Object.assign(book, publisher); 
console.log("After merging publisher:", book);


let bookEntries = Object.entries(book);
console.log("Book as Key-Value Pairs:", bookEntries);
