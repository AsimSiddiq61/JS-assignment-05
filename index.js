//Question no 01//
var ch = prompt("Enter a single character or number:");
var code = ch.charCodeAt(0);

if (code >= 48 && code <= 57) {
    alert("It is a number.");
} else if (code >= 65 && code <= 90) {
    alert("It is an uppercase letter.");
} else if (code >= 97 && code <= 122) {
    alert("It is a lowercase letter.");
} else {
    alert("It is a special character or invalid input.");
}

//Question no 02//
var num1 = +prompt("Enter first integer:");
var num2 = +prompt("Enter second integer:");

if (num1 > num2) {
    alert(num1 + " is larger.");
} else if (num2 > num1) {
    alert(num2 + " is larger.");
} else {
    alert("Both numbers are equal.");
}

//Question no 03//
var num = +prompt("Enter a number:");

if (num > 0) {
    alert("The number is positive.");
} else if (num < 0) {
    alert("The number is negative.");
} else {
    alert("The number is zero.");
}

//question no 04//
var letter = prompt("Enter a single alphabet:").toLowerCase();

if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
    alert(true);
} else {
    alert(false);
}

//Question no 05//
var correctPass = "Pakistan123";
var userPass = prompt("Enter your password:");

if (userPass === "" || userPass === null) {
    alert("Please enter your password");
} else if (userPass === correctPass) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}

//Question no 06//
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

//Question no 07//
var time = +prompt("Enter time in 24-hour format (e.g. 1900 for 7pm):");

if (time >= oooo && time < 1200) {
    alert("Good morning!");
} else if (time >= 1200 && time < 1700) {
    alert("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
    alert("Good evening!");
} else if (time >= 2100 && time <= 2359) {
    alert("Good night!");
} else {
    alert("Invalid time entered.");
}