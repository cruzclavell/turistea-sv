const contenido2 = document.getElementById("contenido2");
let destinos=[];

function crearTarjeta(destino){
    return `<section class="tarjeta diseno2">
                        <h2>${destino.nombre}</h2>
                        <img src="img/destinos/ruta-de-las-flores.jpg" alt="rutadelasflores"
                            alt="Imagen de la ruta de las flores banner">
                        <a href="Destinos/rutadelasflores.html">
                            <button class="boton">Ver más Destinos en la región</button>
                        </a>
                    </section>`;
}

async function obtenerDestinos(){
    const respuesta=await fetch("datos/destinos.json");
    destinos=await respuesta.json(); // toma todo el contenido del archivo json y lo convierte a objeto de tipo javascript
    mostrarDestacados();
}

function mostrarDestacados(){
    const destacados=destinos.filter((d)=>d.destacado === true).slice(0, 3);;
    mostrarDestinos(destacados);
}

function mostrarDestinos(lista){
    for(let posicion=0; posicion<lista.length;posicion++){
    contenido2.innerHTML += crearTarjeta(lista[posicion]);
    }
}

obtenerDestinos();


