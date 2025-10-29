let firstname = "Nabil"
let lastname = "KHAN"
console.log(firstname + " " + lastname)

console.log(firstname.toUpperCase())
console.log(lastname.toLowerCase())

console.log(firstname.length)

console.log(firstname.replace("Nabil", "N"))

console.log(firstname[1])
console.log(firstname.substring(0,5))

let Fruits = ["Apple", "Banana", "Mango", "Orange"]
console.log(Fruits)
console.log(Fruits[2])
Fruits.push("Grapes")
console.log(Fruits)
Fruits.pop()
console.log(Fruits)
Fruits.shift()
console.log(Fruits)

// Fruits = Fruits.filter(fruit => fruit !== "Banana")
// console.log(Fruits)
Fruits = Fruits.map(fruit => fruit !== "Mango")
console.log(Fruits)