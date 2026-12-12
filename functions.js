// function without param
function add (){
    let a = 10
    let b = 20
    let c = a + b
    console.log(c)
}

// function with param
function add2(a , b){
    let c = a + b
    console.log(c)
}

function displayName (name) {
    console.log(`Hello ${name}`)
}

displayName("Kenneth")
displayName("Ignis")

function multiply(a, b){
    let c = a * b
    console.log(c)
}

multiply(10, 5)

function subtract(t, h){
    let k = t - h
    console.log(k)
}

subtract(33, 23)

function greet(name){
    console.log(name)
    return `You're welcome to my humble abode ${name}`
}

console.log(greet ("Etuk"))

function ageChecker(age) {
    if (age >= 18) {
    return ("You be Egbon")
} else {
    return ("You be small pikin")
    }
}

console.log(ageChecker(27))
console.log(ageChecker(21))
console.log(ageChecker(26))
console.log(ageChecker(20))
console.log(ageChecker(25))
console.log(ageChecker(19))
console.log(ageChecker(17))



const ask = function(name) {
    return "Hi " + name
};

console.log(ask ("Jerome"))

const multiply2 = (a, b) => {return a * b};

//Arrow:
const multiply3 = (a, b) => {return a * b}
//arrow functions with one line
const oneLine = (name) => `HI!!! ${name}`
//arrow functions with one parameter
const double = num => num * 2

console.log(multiply3(4, 5))
console.log(oneLine("Samuel"))
console.log(double(4))

const grader = (score)=>{
    if(score>=70){
        return "Grade A"
    } else if(score >= 50){
        return "Grade B"
    } else if(score >= 30){
        return "Grade C"
    } else{
        return "Grade F"
    }
}

console.log(grader(75))
console.log(grader(2))
console.log(grader(44))
console.log(grader(23))

// Scope in javascript is where your variable can be seen and used

//global scope
let schoolfees;
const payFees = ()=>{
    schoolfees = 5000
    return schoolfees
}


console.log(payFes())
console.log("this is school fees" + schoolfees)

//local scope
const payFees2 =()=>{
        let schoolfees2 = 5000
        return schoolfees
}

console.log(payFees2())
console.log("this is school fees" + schoolfees2)

