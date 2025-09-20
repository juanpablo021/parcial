//programacion funcional

//asignar una funcion a una variable
//const suma = function (a,b){
    //return a+b;
//}
//console.log(suma(3,5))

//function operacion(a,b,funcion){
   // return funcion(a,b)
//}
//console.log(operacion(4,7, suma))

//retornar una funcion como resultado de otra funcion
// function multiplicador(numero1){
//     return function(numero2){
//         return numero1 * numero2
//     }
// }
// const primerllamado = multiplicador(2)
// console.log(primerllamado(5));

// //almacenar funciones en estructuras de datos
// const funciones = {
//     suma: function(a,b){
//         return a + b;
//     },
//     nombre :"juan",

//     resta: function(a,b){
//         return a - b;
//     }
// }
// console.log(funciones.suma(5,3))

//funciones puras

//impura
// let contador= 0
// function suma(num){
//     contador+= num;
//     return contador;
// }
// console.log(suma(5))
// console.log(suma(3))
// console.log(suma(3))
// //pura
// function sumapura(a,b){
//     return a+b;
// }
// console.log(sumapura(3,2))

//inmutabilidad

// let persona = {
//     nombre: "juan",
//     edad: 45,
// }

// //directa
// persona.edad=10
// console.log(persona)

//objeto inmutable
// let persona = Object.freeze({
//     nombre: "juan",
//     edad: 45,
// })
// persona.edad=10
// console.log(persona)

//copia inmutable
let persona ={
    nombre: "juan",
    edad: 45,
}
const copiapersona = {...persona, edad:90, nacionalidad:"colombia"}
console.log(copiapersona)