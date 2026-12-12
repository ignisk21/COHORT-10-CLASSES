// an object is a collection of related data stored as key-value pairs. Think of it as a way to describe a real-world thing with multiple properties.
// A student id card. It holds one person's details; name, age, department and id number.

let studentData = {
    name: "Ada",
    age: 20, 
    course: "Backend Development",
}

console.log(studentData)

// accessing object properties
let student = {
    name: "Ngozi Adeyemi",
    age: 21,
    department: "Computer Science",
    isEnrolled: true
}
console.log(student.name)
console.log(student.age)
console.log(student.department)
console.log(student.isEnrolled)

//access with [""]
console.log(student["name"])
console.log(student["age"])
console.log(student=["department"])
console.log(student["isEnrolled"])

let phone = {
    brand: "Samsung",
    model: "Galaxy S22",
    price: 350000
}

// ADD a new property 
phone.color = "Phantom Black"
console.log(phone.price)

// UPDATE an existing property
phone.price = 32000;
console.log(phone.price)

// DELETE a property
delete phone.model;
console.log(phone.model)

console.log(phone)

// objects destructuring
let employee = {
    name: "Tunde Balogun",
    role: "Frontend Developer",
    salary: 450000,
    city: "Lagos"
}

// without destructuring (long way)
let name1 = employee.name
let role1 = employee.role
let salary1 = employee.salary
let city1 = employee.city
console.log(name1)
console.log(role1)
console.log(salary1)
console.log(city1)

// with destructuring (short and clean!)
const {name, role, salary, city} = employee
const {name : fullName, role : jobRole} = employee; // renaming

console.log(fullName)
console.log(jobRole)
console.log(name)
console.log(role)
console.log(salary)
console.log(city)



