// Chapter 25 



// Question 11

// var userInput = prompt("Enter any text:");

// var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write("User Input: " + userInput + "<br>");
// document.write("Title Case: " + titleCase);

// Question 12

// var num = 35.36;
// var str = num.toString();
// var result = str.replace(".", "");

// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

// Question 13

// SIr Yeh Wala Sawal Zara Explain KrKe Bta Dijeyega

// Question 14

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");
// var searchItem = userInput.toLowerCase();

// if (A.includes(searchItem)) {
//   alert(searchItem + " is available at index " + A.indexOf(searchItem) + " in our bakery.");
// } else {
//   alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

// Question 15

// var password = prompt("Enter your password:");

// if (password.length < 6) {
//   alert("Password must be at least 6 characters long.");
// } else if (!isNaN(password.charAt(0))) {
//   alert("Password should not start with a number.");
// } else if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
//   alert("Password must contain both alphabets and numbers.");
// } else {
//   alert("Password is valid!");
// }

// Question 16

// var university = "University of Karachi";
// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//   document.write(arr[i] + "<br>");
// }

// Question 17

// var userInput = prompt("Enter any word:");
// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("User input: " + userInput + "<br>");
// document.write("Last character: " + lastChar);

// Question 18

// var str = "The quick brown fox jumps over the lazy dog";

// var lowerStr = str.toLowerCase();

// var count = (lowerStr.match(/the/g) || []).length;

// document.write("Text: " + str + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'");


// Chapter 26 to 30



// Question 01

// var num = +prompt("Enter a positive integer:");

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num));

// Question 02

// var num = +prompt("Enter a negative floating point number:");

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num));

// Question 03

// var num = +prompt("Enter a number:");

// document.write("The absolute value of " + num + " is " + Math.abs(num));

// Question 04

// var dice = Math.floor(Math.random() * 6) + 1;

// document.write("Random dice value: " + dice);

// Question 05

// var toss = Math.random();

// if (toss < 0.5) {
//     document.write("Random coin value: Heads");
// } else {
//     document.write("Random coin value: Tails");
// }

// Question 06

// var randomNumber = Math.floor(Math.random() * 100) + 1;

// document.write("Random number between 1 and 100: " + randomNumber);

// Question 07

// var userInput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");

// var weight = parseFloat(userInput);

// document.write("The weight of user is " + weight + " kilograms");

// Question 08

// var secretNumber = Math.floor(Math.random() * 10) + 1;

// var userGuess = parseInt(prompt("Guess the secret number (between 1 and 10):"));

// if (userGuess === secretNumber) {
//     alert("Congratulations! You guessed the correct number 🎉");
// } else {
//     alert("Sorry! The secret number was " + secretNumber);
// }
