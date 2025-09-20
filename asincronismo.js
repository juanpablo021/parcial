//sincronismo
// console.log("paso 1");
// console.log("paso 2");
// console.log("paso 3");

//asincronismo
//callbacks

// mostarmensaje = (mensaje, funcioncallback)=> {

//    setTimeout(() => {
//     funcioncallback();
//    }, 5000);
//     console.log("mensaje recibido:", mensaje);
// }
// funcioncallback = () => {
//     console.log("callback ejecutado")
// }
// mostarmensaje("hola mundo", funcioncallback)

//promesas 

const obtenernumeroaleatorio = ( )=> {
    return new Promise((resolve, reject) =>{
        const numero = Math.random ()
        if(numero >0.5){
            resolve(numero)
        }else{
            reject("el numero es menor o igual a 0.5")
        }
    })
}

// obtenernumeroaleatorio()
// .then((numero)=>{
//     console.log("numero obtenido", numero)
// })
// .catch((error)=>{
//     console.log("error:",error)
// })

//async await


const obtenerymostrarnumeroaleatorio = async () => {
 try{
    const numero= await  obtenernumeroaleatorio();
    console.log("numero obtenido", numero);
 }catch (error){
    console.log("ocurrio un error", error)
 }
}
obtenerymostrarnumeroaleatorio()