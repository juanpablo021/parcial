const obtenervalorinput = () =>{
    let inputTexto= document.getElementById("input_pais")
    let valor = inputTexto.value
   peticionApi(valor)
}

const peticionApi = (pais) =>{
    const baseurl = 'https://restcountries.com/v3.1/';
    const endpoint = `name/${pais}`;
    const url =  `${baseurl}${endpoint}`;

    axios.get(url)
    .then((res) => printData(res.data))
    .catch((err)=> console.log(err))
}

const printData = (data) =>{
    let respuesta = document.getElementById('show-info')
    respuesta.innerHTML =`
 <h3>${data[0].name.common}</h3>
 <h3>${data[0].capital}</h3> 
  <h3>${data[0].subregion}</h3>  
<img src="${data[0].flags.png}" alt="Bandera de ${data[0].name.common}" width="100">


    `
}