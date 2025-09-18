const carousel = document.querySelector(".carousel-container");
const images = document.querySelectorAll(".carousel-container img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function showSlide(i) {
  if (i < 0) {
    index = images.length - 1;
  } else if (i >= images.length) {
    index = 0;
  } else {
    index = i;
  }
  carousel.style.transform = `translateX(${-index * 100}%)`;
}

prevBtn.addEventListener("click", () => showSlide(index - 1));
nextBtn.addEventListener("click", () => showSlide(index + 1));

// Auto-play cada 5s
setInterval(() => showSlide(index + 1), 5000);


// Esta es la funcion que hace que el boton muestre y oculte el texto
function ShowHide() {
    var container = document.getElementsByClassName("text")[0];
    if (container.style.visibility === "hidden") {
        container.style.visibility = "visible";

    } else {
        container.style.visibility = "hidden";
    }
}

 document.addEventListener('DOMContentLoaded', function() {
  const carrusel = document.querySelector('.carrusel');
  const tarjetas = document.querySelectorAll('.tarjeta');

  if (!carrusel || tarjetas.length === 0) return;

  let indice = 0;

  function actualizarCarrusel(i) {
    tarjetas.forEach((tarjeta, idx) => {
      tarjeta.classList.remove('activo');
      // solo la tarjeta central es activa
      if (idx === i) tarjeta.classList.add('activo');
    });

    // mover el carrusel para centrar la tarjeta activa
    const offset = -i * (tarjetas[0].offsetWidth + 20) + (carrusel.parentElement.offsetWidth - tarjetas[0].offsetWidth) / 2;
    carrusel.style.transform = `translateX(${offset}px)`;
  }

  // mostrar primera tarjeta
  actualizarCarrusel(indice);

  // rotación automática cada 4s
  setInterval(() => {
    indice = (indice + 1) % tarjetas.length;
    actualizarCarrusel(indice);
  }, 4000);
});
