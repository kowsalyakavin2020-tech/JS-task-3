// Number greater than 10
let num = 15;
if (num > 10) {
    console.log("Number is big");
}

// Eligible to vote
let age = 20;
if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}

//  Temperature check
let temperature = 35;
if (temperature > 30) {
    console.log("Hot");
} else {
    console.log("Cool");
}

// Positive or Negative
let no = -5;
if (no >= 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

// Number greater than 10
var nil = 15;
if (num > 10) {
    console.log("Number is big");
}

// Eligible to vote
let ages = 20;
if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}

//  Temperature check
let temperatures = 35;
if (temperature > 30) {
    console.log("Hot");
} else {
    console.log("Cool");
}

// Positive or Negative
let number = -5;
if (number >= 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

// Even or Odd
let n = 7;
if (n % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
// Grade calculation
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Time message
let hour = 14;

if (hour < 12) {
    console.log("Morning");
} else if (hour < 16) {
    console.log("Afternoon");
} else if (hour < 20) {
    console.log("Evening");
} else {
    console.log("Night");
}

// Zero, positive, negative
let num1 = 0;

if (num1 > 0) {
    console.log("Positive");
} else if (num1 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Score result
let score = 80;

if (score >= 100) {
    console.log("Winner");
} else if (score >= 50) {
    console.log("Good");
} else {
    console.log("Try again");
}

// Largest of 3 numbers
let a = 10, b = 20, c = 15;

if (a > b && a > c) {
    console.log("A is largest");
} else if (b > a && b > c) {
    console.log("B is largest");
} else {
    console.log("C is largest");
}
// Day name
let day = 1;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}

//  Traffic Light
let trafficLight = "Red";

switch (trafficLight) {
    case "Red":
        console.log("Stop");
        break;
    case "Yellow":
        console.log("Ready");
        break;
    case "Green":
        console.log("Go");
        break;
}

// Role
let role = "Admin";

switch (role) {
    case "Admin":
        console.log("Full Access");
        break;
    case "User":
        console.log("Limited Access");
        break;
    case "Guest":
        console.log("View Only");
        break;
}
//  Print 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//  Print 10 to 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// Even numbers 1 to 20
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Odd numbers
for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

// Table of 5
for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}

// Print 1 to 5
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

// Print 5 to 1
let j = 5;
while (j >= 1) {
    console.log(j);
    j--;
}

// Even numbers 1–10
let k = 1;
while (k <= 10) {
    if (k % 2 === 0) {
        console.log(k);
    }
    k++;
}

// Sum 1 to 10
let sum = 0;
let x = 1;

while (x <= 10) {
    sum += x;
    x++;
}

console.log("Sum =", sum);


// Print 1 to 5
let d = 1;

do {
    console.log(d);
    d++;
} while (d <= 5);

// Multiples of 3
let m = 3;

do {
    console.log(m);
    m += 3;
} while (m <= 30);

// Print characters
let text = "javascript";

for (let char of text) {
    console.log(char);
}

// Fruits array
let fruits = ["apple", "banana", "orange"];

for (let fruit of fruits) {
    console.log(fruit);
}

// Sum of array
let numbers = [10, 20, 30];
let total = 0;

for (let num of numbers) {
    total += num;
}

console.log(total);
let student = {
    name: "Ajith",
    age: 25,
    department: "IT"
};

// Print keys and values

for (let key in student) {
    console.log(key + " : " + student[key]);
}

//Addition
function add(a, b) {
    return a + b;
}

console.log(add(10, 5));

//Square

function square(num) {
    return num * num;
}

console.log(square(6));


