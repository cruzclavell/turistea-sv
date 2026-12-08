const contenido = document.getElementById("contenido");
const contenido2 = document.getElementById("contenido2");
let destinos=[];

function crearTarjeta(destino) {
    return `<section class="tarjeta diseno">
                <h2 id="titulo">${destino.nombre}</h2>
                <img id="imgdestinos" alt="rutadelasflores"
                    alt="Imagen de la ruta de las flores banner">
                <a href="destino.html">
                    <button class="boton">Ver detalles</button>
                </a>
            </section>`;
}

async function obtenerDestinos(){
    const respuesta=await fetch("datos/destinos.json");
    destinos=await respuesta.json(); // toma todo el contenido del archivo json y lo convierte a objeto de tipo javascript
    mostrarDestinos(destinos);
}

function mostrarDestinos(lista){
    for(let posicion=0; posicion<lista.length;posicion++){
    contenido.innerHTML += crearTarjeta(lista[posicion]);
    }
}

obtenerDestinos();


