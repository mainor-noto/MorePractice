/*
WEB U1B1 + U1B2 Practice
Strings + Numbers (NO functions)
*/

console.log("\n=== PART A: Variables + typeof ===\n");

// TODO A1: Create a variable called firstName (string)
// TODO A2: Create a variable called lastName (string)
// TODO A3: Create a variable called gradeLevel (number)
// TODO A4: Log each variable and its typeof
let firstName = "Mainor"
let lastName = "Martinez"
let gradeLevel = 12

console.log("firstName:", firstName, "| Type: ", typeof firstName)
console.log("lastName:", lastName, "| Type: ", typeof lastName)
console.log("gradeLevel:", gradeLevel, "| Type: ", typeof gradeLevel)


// Example output style (you can match this format):
// firstName: Nick | type: string


console.log("\n=== PART B: Building strings ===\n");

// TODO B1: Create fullName using firstName + lastName (include a space)
let fullName = firstName +" "+ lastName
// TODO B2: Create a username using:
// - first letter of firstName + lastName
// - all lowercase
// Example: "narmstrong"
let username = firstName[0]+ lastName
// TODO B3: Log fullName and username
console.log(username.toLowerCase());
console.log(fullName);


// Helpful hints (not required):
// - firstName[0]
// - .toLowerCase()


console.log("\n=== PART C: String skills ===\n");

// TODO C1: Log the length of fullName
console.log(fullName.length)
// TODO C2: Log fullName in ALL CAPS
console.log(fullName.toUpperCase());
// TODO C3: Log the last character of fullName
console.log(fullName[14])
// TODO C4: Check if fullName includes a space (true/false) and log it
hasSpace = fullName.indexOf(" ") !==-1;
console.log(hasSpace);
// TODO C5: Replace spaces in fullName with hyphens and log it
// Example: "Nick-Armstrong"
console.log(fullName.replaceAll(" ","-"));


console.log("\n=== PART D: Numbers + math ===\n");

// Scenario: You run a tiny school store.
// You sold some items and need totals.

// TODO D1: Create variables:
// - pencilsSold (number)
// - pencilPrice (number)
// - notebooksSold (number)
// - notebookPrice (number)
// Choose realistic values (example: pencilsSold = 17, pencilPrice = 0.25)
let pencilsSold = "15"
let pencilPrice = ".30"
let notebooksSold = "10"
let notebookPrice = "2.00"



// TODO D2: Calculate subtotal = (pencilsSold * pencilPrice) + (notebooksSold * notebookPrice)
let subtotal = (pencilsSold * pencilPrice) + (notebooksSold * notebookPrice)
// TODO D3: Create taxRate (example: 0.07)
let taxRate = (0.07)
// TODO D4: Calculate taxAmount
let taxAmount = (subtotal * taxRate)
// TODO D5: Calculate total
let total = (subtotal + taxAmount)
// TODO D6: Log subtotal, taxAmount, total
// IMPORTANT: Use .toFixed(2) when logging money
console.log(taxAmount.toFixed(2))
console.log(subtotal.toFixed(2))
console.log(total.toFixed(2))


console.log("\n=== PART E: Converting strings to numbers ===\n");

// Scenario: Data came in as strings (like form inputs)
const inputA = "12";
const inputB = "5.5";

// TODO E1: Create numA and numB as numbers (not strings)
let numA = Number (inputA)
let numB = Number (inputB)
// TODO E2: Log numA + numB (should be 17.5 if done right)
console.log (numA + numB)
// TODO E3: Log inputA + inputB (this will be string concatenation)
console.log (inputA + inputB)
// TODO E4: Log the typeof of inputA and numA to prove the difference
console.log (typeof inputA)
console.log(typeof numA)
// Stretch (still no functions):
// TODO E5: Round numB to the nearest whole number and log it
console.log(Math.round(numB))
// TODO E6: Use Math.floor and Math.ceil on numB and log both
console.log(Math.floor,Math.ceil(numB))
