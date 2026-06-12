const inicio = new Date("2025-11-01T00:00:00");

function actualizarTiempo(){

    const ahora = new Date();

    let diferencia =
    Math.floor((ahora - inicio)/1000);

    const meses =
    Math.floor(diferencia/(60*60*24*30.44));

    diferencia -= meses*(60*60*24*30.44);

    const dias =
    Math.floor(diferencia/(60*60*24));

    diferencia -= dias*(60*60*24);

    const horas =
    Math.floor(diferencia/3600);

    diferencia -= horas*3600;

    const minutos =
    Math.floor(diferencia/60);

    diferencia -= minutos*60;

    const segundos =
    diferencia;

    document.getElementById("tiempo").innerHTML =
    `
    ${meses} meses ❤️
    ${dias} días ❤️
    ${horas} horas ❤️
    ${minutos} minutos ❤️
    ${segundos} segundos
    `;
}

setInterval(actualizarTiempo,1000);

actualizarTiempo();


// corazones flotando

const contenedor =
document.getElementById("corazones");

setInterval(()=>{

    const corazon =
    document.createElement("div");

    corazon.classList.add("corazon");

    corazon.innerHTML="❤️";

    corazon.style.left =
    Math.random()*100+"vw";

    corazon.style.fontSize =
    (Math.random()*25+15)+"px";

    contenedor.appendChild(corazon);

    setTimeout(()=>{
        corazon.remove();
    },8000);

},500);
