//objetos

let persona = {
   nombre:"juan",
   edad:27,
   casado:false,
   hobbies: ["leer", "confucir"]
}
//console.log(persona["edad"])
persona.ciudad = "medellin"
persona.edad= 50
delete persona.casado
//console.log(persona)

//arreglos
let colores =["blanco","negro","verde"]
//console.log(colores)
//console.log(colores[2])
//console.log(colores[0])

//concat
let frutas1 =["manzana","pera"]
let frutas2 =["uva","naranja"]

//let todaslasfrutas = frutas1.concat(frutas2)
//console.log(todaslasfrutas)
//console.log(frutas2.includes("uva"))

//indexof

let frutas =["manzana","pera", "fresas"]
//console.log(frutas.indexOf("uvas"))

//push

//frutas.push("uvas", "guayabas", "mangos")
//console.log(frutas)

//pop
//let ultimoelemento = frutas.pop();
//console.log(ultimoelemento)
//console.log(frutas)

//shift
//let primerelemento = frutas.shift();
//console.log(primerelemento)
//console.log(frutas)

//unshift
//frutas.unshift("uvas","papayas","limon" )
//console.log(frutas)

//reverse
//let letras = ["a", "b", "c","e"]
//letras.reverse()
//console.log(letras)