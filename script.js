// Lógica del Carrusel de Servicios/Tecnologías
const slides = document.querySelectorAll('.carousel-slide');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
let currentIndex = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

// Eventos de los botones
if (nextBtn && prevBtn) { // Verificación de seguridad por si no existen
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
}

// Cambio automático cada 5 segundos (Animación interactiva en tiempo real)
if (slides.length > 0) { // Verificación de seguridad
    setInterval(nextSlide, 5000);
}