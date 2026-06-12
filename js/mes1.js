// ===========================
// MODAL PARA LAS FOTOS
// ===========================

const fotos = document.querySelectorAll(".foto");

const modalElement = document.getElementById("fotoModal");

if(modalElement){

    const modal = new bootstrap.Modal(modalElement);

    const fotoGrande =
    document.getElementById("fotoGrande");

    fotos.forEach(foto => {

        foto.style.cursor = "pointer";

        foto.addEventListener("click", () => {

            fotoGrande.src = foto.src;

            modal.show();

        });

    });

}

// ===========================
// MENSAJE ROMÁNTICO ALEATORIO
// ===========================

const mensajes = [

    "❤️ Gracias por formar parte de mi vida.",

    "💕 Cada recuerdo contigo merece estar en este museo.",

    "🌹 Este fue el inicio de nuestra historia.",

    "🥰 Aquí comenzó la mejor etapa de mi vida.",

    "💖 Cada fotografía guarda un pedacito de mi corazón.",

    "✨ Contigo aprendí que los recuerdos más bonitos se construyen de a dos."

];

const mensajeAleatorio =
mensajes[Math.floor(Math.random() * mensajes.length)];

setTimeout(() => {

    const alerta = document.createElement("div");

    alerta.className =
    "alert alert-danger text-center position-fixed top-0 start-50 translate-middle-x mt-3 shadow";

    alerta.style.zIndex = "9999";

    alerta.style.maxWidth = "600px";

    alerta.innerHTML = mensajeAleatorio;

    document.body.appendChild(alerta);

    setTimeout(() => {

        alerta.remove();

    }, 5000);

}, 1000);


// ===========================
// ANIMACIÓN DE APARICIÓN
// ===========================

const cards =
document.querySelectorAll(".card-foto");

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0)";

        }

    });

},{
    threshold:0.2
});

cards.forEach(card=>{

    card.style.opacity = "0";

    card.style.transform =
    "translateY(50px)";

    card.style.transition =
    "all .8s ease";

    observer.observe(card);

});


// ===========================
// EFECTO HOVER EN IMÁGENES
// ===========================

fotos.forEach(foto => {

    foto.addEventListener("mouseenter", () => {

        foto.style.transform = "scale(1.05)";

        foto.style.transition = ".4s";

    });

    foto.addEventListener("mouseleave", () => {

        foto.style.transform = "scale(1)";

    });

});


// ===========================
// TÍTULO DINÁMICO
// ===========================

let alternar = false;

setInterval(() => {

    document.title = alternar
    ? "💖 Mes 1 - Nuestra Historia"
    : "🌹 Museo de Nuestra Historia";

    alternar = !alternar;

}, 3000);