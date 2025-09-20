//variables
let frutas = ["pera","banano"]
//console.log(frutas) 

//scope variables
//Scope global
let global = "soy global"

//scope local
function milocal(){
    let local = "soy local"
    console.log(local)
}

function mifuncion(){
    console.log(global,frutas)
}
if(true){
    let insideblock = "estoy en el bloque"
    console.log(insideblock)
}
//declaracion de variables
var edad = 20

if(edad>=18){
    var esadulto =true;
}
console.log(esadulto)
let block= "hola"
const perro = "juanito"
