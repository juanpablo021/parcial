// function saludo(){

// }
// const saludo2 = () => console.log("hola")
// saludo2()

// const sumar= (a,b)=> a+b
// console.log (sumar(5,9));



//imperativa
const numeros = [1,2,3,4,5,6]
// let cuadrados = []
// for(let i = 0; i< numeros.length; i++){
//     cuadrados.push(numeros[i]*numeros[i])
// }
// console.log(cuadrados)

//declarativa

// const cuadradosdeclarativos = numeros.map(num => num *num)
// console.log(cuadradosdeclarativos)

//map

//filter
// const pares = numeros.filter(numero=> numero % 2 === 0);
// console.log(pares)

//reduce
// const suma = numeros.reduce((acc,curr)=> acc+curr,0)
// console.log(suma)

//foreach
// numeros.forEach(function(numero, index){
// console.log('numero en la posicion ${index} ${numero}' )
// })

//find
 const frutas = ["manzanas", "peras", "maracuya","pera"]
// const frutaencontrada = frutas.find(fruta => fruta === "pera")

// console.log(frutaencontrada)

//some
const resultado= frutas.some(fruta => fruta === "peras")
console.log(resultado)