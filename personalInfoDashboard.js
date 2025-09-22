/*
Declare the following variables using appropriate keywords (let or const):
- firstName: string — your first name
- lastName: string — your last name
- birthYear: number — your birth year
- currentYear: number — this year (2025)
- isStudent: boolean — true or false
- hobbies: array of at least 3 strings
- contact: object with keys email, phone, city

Log the following sentences
“Hi, my name is {firstName} {lastName}. I live in {city}.”
“I am {currentYear - birthYear} years old and currently {isStudent ? "a student" : "not a student"}.”
*/

const firstName = "Veronika";
const lastName = "Jaghinyan";
const birthYear = 1994;
const currentYear = 2025;
const isStudent = false;
const hobbies = [
	"Swimming",
	"Leaning foreign languages",
	"Playing tennis",
	"Watching TV shows",
];
const contact = {
	email: "example@gmail.com",
	phone: "+37499111111",
	city: "Yerevan",
};

console.log(
	`Hi, my name is ${firstName} ${lastName}. I live in ${contact.city}.`
);
console.log(
	`I am ${currentYear - birthYear} years old and currently ${
		isStudent ? "a student" : "not a student"
	}.`
);

/*
 Type Coercion & Comparison
  Add two variables:
  - ageString = "25" (string)
  - ageNumber = 25 (number)

  Use both == and === to compare them and log the results
  Log the data types of both variables.
*/

const ageString = "25";
const ageNumber = 25;

const looseEquality = ageString == ageNumber;
const strictEquality = ageString === ageNumber;

console.log(`Loose Equality: ${looseEquality}`);
console.log(`Strict Equality: ${strictEquality}`);

console.log(`ageString data type: ${typeof ageString}`);
console.log(`ageNumber data type: ${typeof ageNumber}`);

/*
Create a variable score (number between 0 and 100).
Write an if...else if...else block to print:
  A: 90-100
  B: 80-89
  C: 70-79
  D: 60-69
  F: below 60
*/

const score = 94;
let grade = null;

if (score >= 90 && score <= 100) {
	grade = "A";
	console.log("A: 90-100");
} else if (score >= 80) {
	grade = "B";
	console.log("B: 80-89");
} else if (score >= 70) {
	grade = "C";
	console.log("C: 70-79");
} else if (score >= 60) {
	grade = "D";
	console.log("D: 60-69");
} else if (score >= 0) {
	grade = "F";
	console.log("F: below 60");
} else {
	grade = null;
	console.log("Invalid score");
}

/*
Use a switch statement to print a message based on the grade:
  A → “Excellent work!”
  B → “Good job!”
  C → “Keep improving.”
  D → “Try harder.”
  F → “Needs serious effort.”
*/

switch (grade) {
	case "A":
		console.log("Excellent work!");
		break;
	case "B":
		console.log("Good job!");
		break;
	case "C":
		console.log("Keep improving.");
		break;
	case "D":
		console.log("Try harder.");
		break;
	case "F":
		console.log("Needs serious effort.");
		break;
	default:
		console.log("Invalid grade");
}

/*
Use a ternary operator to print:
  “You passed.” if grade is C or above
  Otherwise, “You failed.”
*/

const result =
	grade === "A" || grade === "B" || grade === "C"
		? "You passed."
		: "You failed.";

console.log(result);
