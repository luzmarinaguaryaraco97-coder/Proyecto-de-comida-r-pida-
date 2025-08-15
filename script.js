document.addEventListener("DOMContentLoaded", function() {

    // Desplazamiento suave para los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevenir el comportamiento por defecto del ancla
            e.preventDefault();

            // Obtener el id del objetivo (ej. '#menu')
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            // Desplazarse suavemente a la sección
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Manejo del formulario de contacto
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function(e) {
        // Prevenir el envío real del formulario
        e.preventDefault();

        // Obtener los datos del formulario
        const formData = new FormData(this);
        const name = formData.get('name');

        // Simular el envío y mostrar un mensaje de éxito
        formMessage.textContent = `¡Gracias por tu mensaje, ${name}! Te responderemos pronto.`;
        formMessage.style.color = '#4ECDC4';

        // Limpiar el formulario después de 2 segundos
        setTimeout(() => {
            contactForm.reset();
            formMessage.textContent = '';
        }, 4000);
    });

});