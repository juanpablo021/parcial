//solicitudes http  (peticiaones de cliente a servidor ,get(recuperar datos), post(guardar), put(editar), delete(eliminar))
//json
//fetch api
// const baseurl = "https://pokeapi.co/"
// const endpoint = "api/v2/pokemon/ditto"
// const url =  `${baseurl}${endpoint} `
// fetch(url)
// .then(response => response.json())
// .then(datos=> console.log(datos))

//asyn await
// const fetchData = async () => {
//     try{
//         const urlbase = "https://rickandmortyapi.com/api/location/8"
//         const responde = await fetch(urlbase)
//         const data= await response.json()
//         console.log(data)
//     }catch (error){
//         console.log("error:", error)
//     }
// }
// fetchData()

const baseurl = "https://jsonplaceholder.typicode.com/"
const endpoint = "/posts"
const url =  `${baseurl}${endpoint} `

//datos enviar

const datos ={
    title: 'buenas de nuevo, modificacion',
    body: 'este body es porque me mandaron a ver el video',
    userId: 1
}

const options= {
    method:'POST',
    headers:{
        'Content-Type': 'application/json'
    },
    body: JSON. stringify(datos)
}
fetch(url, options)
.then(response => response.json())
.then(datos=> console.log(datos))