// if statement
let age = 20;

if (age > 16) {
    console.log("You're ready for school.");
} else {
    console.log("You're not ready for school.");
}

let score = 54;

 if(score >= 70) {
    console.log("Grade A");
} else if(score >= 60 && score <= 69) {
    console.log("Grade B");
} else if(score >= 50 && score <= 59) {
    console.log("Grade C");
} else if(score >= 45 && score <= 49) {
    console.log("Grade D");
} else if(score < 45) {
    console.log("Grade F")
}

let signUpName = "Esther";
let signUpPassword = "123456789";

if (signUpName === "Esther" && signUpPassword === "123456789") {
    console.log('Weclome ${signUpName}');
}   else {
    console.log("Invalid credentials");
}

const savedEmail = "esther.dev@gmail.com";
const savedPassword = "SecretPass123";

let enteredEmail = "esther.dev@gmail.com";
let enteredPassword = "SecretPass123";

if (savedEmail === enteredEmail && savedPassword === enteredPassword) {
    console.log(`You have successfully signed in as ${enteredEmail}`);
} else {
    console.log("Invalid email or password")
}

let newPassword = "123";

if (newPassword.length >= 8) {
    console.log("Strong password")
} else if (newPassword.length >= 5) {
    console.log("Okay password, could be longer") 
}   else {
    console.log("Password too short")
}

const registeredUser = "Esther";

let loginInput = "esther";

if (loginInput.toLowerCase() === registeredUser.toLowerCase()) {
    console.log(`Logged in as ${registeredUser}`)
} else {
    console.log("Invalid Username")
}

let attemptsLeft = 3;

attemptsLeft -= 2;

if (attemptsLeft > 0){
    console.log(`Wrong details. ${attemptsLeft} attempts left.`)
} else  {
    console.log("Account Locked")
}

let votersCard;
let citizen;

if (votersCard && citizen) {
    console.log("You are eligible to vote")
} else if (!votersCard && citizen) {
    console.log("You are not eligible to vote")
} else if (votersCard || citizen) {
    console.log("You are not eligible to vote")
} else if (!votersCard && !citizen) {
    console.log("You are not eligible to vote")
} else {
    console.log("You are not eligible to vote")
}

let waterLevel = 60;

if (waterLevel >= 0 && waterLevel <= 20) {
    console.log("Water level is low.")
} else if (waterLevel >= 21 && waterLevel <= 70) {
    console.log("Water level is moderate.")
} else if (waterLevel >= 71 && waterLevel <= 100) {
    console.log("Water tank is almost full.")
} else {
    console.log("Water level cannot be measured accurately.")
}

let salary = 5000;
let yearsOfService = 4;

if (yearsOfService < 5) {
    console.log(`Bonus : ${salary * 0}`)
} else if(yearsOfService >= 5 && yearsOfService <= 9) {
    console.log(`Bonus : ${salary * 0.1}`)
} else if(yearsOfService >= 10) {
    console.log(`Bonus : ${salary * 0.2}`)
} else {
    console.log("Can't be calculated")
}

let genderOne = "Male";
let genderTwo = "Female";

let selectedGender = genderOne

if (selectedGender === genderOne) {
    console.log("you are male") 
} else if(selectedGender === genderTwo) {
    console.log("you are female")
} else {
    console.log("you are trans")
}

let gender1 = "male";
let gender2 = "female";

selectedGender = gender1;

if (selectedGender === gender2) {
    console.log(`Gender : female`)
} else if (selectedGender === gender1) {
    console.log(`Gender : male`)
} else {
    console.log(`Gender : other`)
}