<<<<<<< HEAD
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
=======
Introduction to JavaScript
Introduction to JavaScript output:- studio
alert("hello from sheryians!!")

Write one line in your own words: “If HTML is skeleton, CSS is clothes — what
is JS is the brain that brings everything to life.”

I ve seen JavaScript being used to show popup alerts on websites like when a form is submitted or when you try to leave a page without saving your data.

function showAlert() {
  alert("Hello! This is a popup alert.");
}

console.log("connected!!")

Move the script tag to the section and see what happens.
When you move the <script> tag to the <head> section, the JavaScript runs before the HTML elements (like buttons) are loaded so the popup does not appear or doesnt work properly.

fixed this:-

Move the <script> tag back to the end of the <body>, or
Add the defer attribute in the <head> 

Running JS in Browser Console
script.js:12 connected!!
2+2
4
alert("hii")
undefined
prompt("muskankhan")
''
prompt("your name")
'muskankhan'
let city = "delhi";city
'delhi'

Variables and Keywords (var, let, const)
var a = "muskan";

let b = "sheryians";

const c = "school";


a = "updated";
b = "updated";
c = "updated"; //This will give an error

console.log(a);
console.log(b);
console.log(c);


{
    let name = "muskan";
    console.log("Inside block:",name);
}
console.log("Outside block:",name);

const PI = 3.14159;
const BASE_URL = "https://api.example.com";
const MAX_USERS = 100;

console.log("Value of PI:", PI);
console.log("Base URL:", BASE_URL);
console.log("Maximum Users Allowed:", MAX_USERS);

PI = 4.0; // error

console.log("After change:", PI);

Logging and Interaction (console, alert, prompt)
let name = "muskan";

let age = "19";

let  city = "delhi";

console.log("Name:", name);     
console.info("Age:", age);      
console.warn("City:", city); 


let userName = prompt("Enter your name:");
alert("Welcome, " + userName + "!");


// Take input from user
let userInput = prompt("Enter something:");

// Show the value
console.log("You entered:", userInput);

// Show the data type of the input
console.log("Type of input:", typeof userInput);


let age = prompt("Enter age:");
console.log(age + 5);

Working with Strings
let msg = "i love sheryians";
console.log(msg.slice(2, 6));//slice

let words = msg.split(" ");
console.log(words);
console.log("Word count:", words.length);//split
let words = msg.split(" ");

console.log(msg.replace("love", "study at"));//replace

let name = "muskan";
console.log(`Hey ${name}, welcome to JS!`);
let msg = "I love JavaScript programming";
console.log(msg.includes("love"));// output:- true

Statements and Semicolons
let name = "muskan"
console.log("muskan")// yaha run kr rha h 

let a = 5
let b = 10
console.log(a + b)
(function() { console.log("hi") })()// confuse hogaya error de rha h 


let name = "muskan"; console.log(`Hey ${name}, welcome to JS!`); // run ho rha hai 

console.log("Hello")
console.log("Welcome to JavaScript")
console.log("This works even without semicolons")// there is also run

Comments
muskan khan this is single line comment.

/*
hello my name is muskan khan 
i love sheryians coding school
i love playing bedminton
*/ // multi-line comment 

Expressions vs Statements
console.log("Line 1: Visible")//visible
/*
console.log("Line 2: Hidden")not visible because this line is comment 
*/
console.log("Line 3: Visible")//visible

5 + 10 // output:- 15 they give value immediately

let x = 10;// not show

let y = (5 + 10) * 2;
console.log(y);// output:- 30

An expression produces a value immediately while a statement performs an action but doesnt return a value directly

 DATA TYPE

let age = 25;                
let name = "Harsh";          
let isStudent = true;        
let skills = ["JS", "HTML"]; 
let user = { city: "delhi" }; 
let x = null;                
let y;                       
let z = Symbol("id"); 

console.log(typeof age);       // number
console.log(typeof name);      // string
console.log(typeof isStudent); // boolean
console.log(typeof skills);    // object
console.log(typeof user);      // object
console.log(typeof x);         // object (special case)
console.log(typeof y);         // undefined
console.log(typeof z);         // symbol

let age = 25; // number
console.log(typeof age); // number

age = "25"; // changed to string
console.log(typeof age); // string


let result = 10 + "5";
console.log(result); // 105 output
console.log(typeof result); // string

Special Values

console.log(1 / 0);// INFINITY
console.log(0 / 0);// NaN
console.log(Number("abc"));//NaN
console.log(undefined + 1);//NaN


null :- intentionally empty
undefined:-not yet assigned


Primitive vs Reference

let x = 5;
let y = x;
y = 10;
console.log(x, y);//Primitive output 5 10 

let obj1 = { name: "muskan" };
let obj2 = obj1;
obj2.name = "Sheryians";
console.log(obj1.name);//Reference output sheryians   this is change together

>>>>>>> 5b24ece56ea4f88b45b72f9913dd9d9b66a90f52
