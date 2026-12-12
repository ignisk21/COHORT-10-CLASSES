let students = ["Ada", "Bayo", "Chisom","David","Emeka"]

console.log(students[0])
console.log(students[2])
console.log(students[4])

// length: how many items are in the array
console.log(students.length)

// Last item using length
console.log(students[students.length - 1])
console.log(students[4])

//array methods
//methods are inbuilt functions that are used to manipulate arrays
//push() - addsa n item to the end of an array
students.push("Femi");
console.log(students)

//pop() - removes the last item from an array
students.pop()
console.log(students)

//shift() - removes th first item from an array
students.shift()

//unshift() - add an item to the beginning of an aray
students.unshift("Ola")

