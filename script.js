document.addEventListener('DOMContentLoaded', () => {
    console.log("¡Santos Pekados está cargado y listo!");

    // JS CONECTADO A LOS IDs DE NAVEGACIÓN EN HTML
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // JS CONECTADO AL ID DEL FORMULARIO EN HTML
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simulación de envío
            alert("¡Mensaje enviado con éxito!");
            contactForm.reset();
        });
    }
});