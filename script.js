
// Assignment - 29 Oct

// 1. Basic Operators (Arithmetic, Assignment, Increment, Decrement,
// Comparison, Logical, Bitwise)

// a. Create two numbers a = 10 and b = 3.
// Perform and log: a + b, a - b, a * b, a / b, a % b.

// let a = 10;
// let b = 3;

// console.log("a + b =", a + b); // Addition
// console.log("a + b =", a - b); // Subtraction
// console.log("a * b =", a * b); // Multiplication
// console.log("a / b =", a / b); // Division
// console.log("a % b =", a % b); // Modulus

// output:-
// a + b = 13
// a - b = 7
// a * b = 30
// a / b = 3.3333333333333335
// a % b = 1

// b. Write: let x = 5; x = x + 3;
// Now rewrite the same using +=.
// Do the same for -=, *=, /=.

// Original way
// let x = 5;
// x = x + 3;
// console.log("x after + :", x); // output 8

// // Using +=
// x = 5;
// x += 3;
// console.log("Using += :", x); // output 8


// // Using -=
// x = 5;
// x -= 3;
// console.log("Using -= :", x); // output 2

// // Using *=
// x = 5;
// x *= 3;
// console.log("Using *= :", x); // output 15

// // Using /=
// x = 5;
// x /= 3;
// console.log("Using /= :", x); // output 1.666...

// c. let count = 5;
// Use count++ and log value before and after.
// Repeat for count–.


// let count = 5;

// Using count++
// console.log("Before count++ :", count); // output 5
// count++;
// console.log("After count++  :", count); // output 6

// // Reset value
// count = 5;

// // Using count--
// console.log("Before count-- :", count); // output 5
// count--;
// console.log("After count--  :", count); //output  4

// d. Compare two values: 5 == “5” and 5 === “5”.
// Observe difference.

// console.log(5 == "5");   // true
// console.log(5 === "5");  // false

// e. Check if 10 is greater than 5, less than 20, and equal to 10.

// let num = 10;
// console.log(num > 5); // true → 10 is greater than 5
// console.log(num < 20);  // true → 10 is less than 20
// console.log(num == 10); // true → 10 is equal to 10

// f. Try logical AND and OR:
// true && false
// true || false
// !(true)

// console.log(true && false);  // false
// console.log(true || false);  // true
// console.log(!true);          // false


// g. Predict the result of:
// (5 > 3 && 10 > 8),
// (5 > 3 || 10 < 8)

// console.log(5 > 3 && 10 > 8);  // true
// console.log(5 > 3 || 10 < 8);  // true

// h. Bitwise (light intro):
// Evaluate 5 & 1 and 5 | 1.
// Write result and your observation (no deep explanation needed now).


//  Bitwise:-In computers numbers are stored in binary (0s and 1s)
// Bitwise operators work bit by bit on these binary forms.

// console.log(5 & 1); // output 1
// console.log(5 | 1); // output 5

// 2. Variable Hoisting in JavaScript

// a. Predict output of:
// console.log(a);
// var a = 10 // output:- undefined

// b. Predict output of:
// console.log(b);
// let b = 10 // error:- Cannot access 'b' before initialization

// c. Predict output of:
// test()
// function test() { console.log("hello") } // output hello

// d. Try writing a function expression before initialization and call it:
// hello()
// var hello = function() { console.log("hii") }// TypeError: hello is not a function
// Write what happened and why.
// TypeError: hello is not a function because only the variable name is hoisted not the function value.

// e. Write one sentence:
// What gets hoisted?
// What does not get hoisted fully?

// Function declarations get fully hoisted (name and body both).

// Variables (var) and function expressions get partially hoisted only the name not the value.

// 3. Conditional Operators (if, else, else-if, ternary, switch)

// a. Take input using prompt for age.
// If age > 18 → log “Adult”.
// Else → log “Minor”.

// let age = prompt("Enter your age:");

// if (age > 18) {
//   console.log("Adult");
// } else {
//   console.log("Minor");
// }

// b. Write a program:
// If marks >= 90 → “A grade”
// Else if marks >= 75 → “B grade”
// Else if marks >= 50 → “C grade”
// Else → “Fail”

// let marks = prompt("Enter your marks:");

// if (marks >= 90) {
//   console.log("A grade");
// } else if (marks >= 75) {
//   console.log("B grade");
// } else if (marks >= 50) {
//   console.log("C grade");
// } else {
//   console.log("Fail");
// }

// c. Create a variable city = “Bhopal”.
// If city is “Bhopal” → log “MP”
// Else if city is “Delhi” → log “Capital”
// Else → log “Unknown City”

// let city = "Bhopal";

// if (city === "Bhopal") {
//   console.log("MP");
// } else if (city === "Delhi") {
//   console.log("Capital");
// } else {
//   console.log("Unknown City"); // output MP
// }

// d. Use ternary operator:
// Let score = 40.
// If score > 35 → “Pass” else “Fail” using a ternary.

// let score = 40;

// let result = score > 35 ? "Pass" : "Fail";

// console.log(result); // output pass

// e. Convert this if-else into a ternary:
// if (temperature > 30) { “Hot” } else { “Pleasant” }

// let temperature = 32;

// let weather = temperature > 30 ? "Hot" : "Pleasant";

// console.log(weather); // hot

// f. Write a switch case:
// Take day number (1 to 7).
// Print the day name.
// Default case: “Invalid Day”.

// let day = parseInt(prompt("Enter day number (1-7):"));

// switch (day) {
//   case 1:
//     console.log("Sunday");
//     break;
//   case 2:
//     console.log("Monday");
//     break;
//   case 3:
//     console.log("Tuesday");
//     break;
//   case 4:
//     console.log("Wednesday");
//     break;
//   case 5:
//     console.log("Thursday");
//     break;
//   case 6:
//     console.log("Friday");
//     break;
//   case 7:
//     console.log("Saturday");
//     break;
//   default:
//     console.log("Invalid Day");
// }

// g. Using logical operators in condition:
// If age > 18 and country == “India” → log “Eligible for Vote”
// Else → “Not Eligible”

// let age = Number(prompt("Enter your age:"));
// let country = prompt("Enter your country:").trim().toLowerCase();

// if (age > 18 && country === "india") {
//   console.log("Eligible for Vote");
// } else {
//   console.log("Not Eligible");
// }

