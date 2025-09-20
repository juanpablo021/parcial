//operadores logicos y estructuras de control

//if-else
let edad = 20
if(edad>=18){
//console.log("eres mayor de edad")
} else{
     // console.log("menor de edad")
}

//edad >=18 ? console.log("eres mayor de edad"): console.log("eres menor de edad")

//else-if
let puntaje = 75
if(puntaje>=90){
  //  console.log("excelente")
//}else if(puntuaje>=70){
  //  console.log("sobresaliente")
}else{
//    console.log("sigue intentando")
}

//bucles - loops

//for
for(let i = 0; i<=5; i++){
   // console.log("iteracion" + i)
}

//bucle while

let contador= 0;
while(contador<3){
  //  console.log("contando"+contador)
contador++;
}

//swith - case
let diasemana = "lunes";
switch(diasemana){
    case "lunes":
      //  console.log("hoy es lunes")
        break;
    case "martes":
        console.log("hoy es martes")

        default:
            console.log("hoy no es ninguno de los dias")

}

//try catch
try{
    let resultado =10/5;
   // console.log(resultado)
}catch (error){
    console.log("error", error.message);
}

//operadores logicos

//&&(AND Logico)
let edad_bool= false;
let persona = false;

if(edad_bool && persona){
 //   console.log("ambos son verdaderos")
}else{
 //   console.log("hay uno falso")
}

// || (OR logico)

if(edad_bool || persona){
   // console.log("una de las 2 es verdadera")
}else{
   // console.log("ambas son falsas")
}

// ! (not logico)

console.log(!edad_bool)

let nombre = ""
if(nombre ==="" || nombre ===null || nombre === bundefined){
    console.log("el nombre no esta definido")
}
if(!nombre){
     console.log("el nombre no esta definido")
}

// comparador de igualdad ==
console.log (5==5)
console.log (5==10)
console.log (5=="5")

//comparador de igualdad estricto ===
console.log (5===5)
console.log (5==="5")

//comparador de desiguladad !=
console.log (5!=10)
console.log ("hola"!= "adios")
console.log (5!="5")

console.log (3>2)