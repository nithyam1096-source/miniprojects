let total = math + science + english + history + computer;
let average = total / 5;
let grade;

if (average >= 90) {
  grade = "A";
} else if (average >= 75) {
  grade = "B";
} else if (average >= 50) {
  grade = "C";
} else {
  grade = "F";
}
console.log("📘 Student Grade Report");
console.log("-------------------------");
console.log(`Total Marks: ${total}`);
console.log(`Average Marks: ${average.toFixed(2)}`);
console.log(`Grade: ${grade}`);
alert(`Total Marks: ${total}\nAverage: ${average.toFixed(2)}\nGrade: ${grade}`);
