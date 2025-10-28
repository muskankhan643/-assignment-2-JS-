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

