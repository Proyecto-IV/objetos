    const track = document.getElementById('carruselTrack');
    const dotsContainer = document.getElementById('carruselDots');
    const slides = track.querySelectorAll('.carrusel-slide');
    let indiceActual = 0;

    // Crear los puntos (dots) según cantidad de slides
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => irASlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.dot');

    function actualizarCarrusel() {
      track.style.transform = `translateX(-${indiceActual * 101.5}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[indiceActual].classList.add('active');
    }

    function moverCarrusel(direccion) {
      indiceActual = (indiceActual + direccion + slides.length) % slides.length;
      actualizarCarrusel();
    }

    function irASlide(i) {
      indiceActual = i;
      actualizarCarrusel();
    }

    // Autoplay cada 5 segundos (opcional, quitar si no lo quieres)
    // setInterval(() => moverCarrusel(1), 5000);