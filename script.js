// 1. Mensaje de bienvenida al cargar la página
window.onload = function() {
    alert("¡Bienvenido a Cafetería Borcelle! Esperamos que disfrutes de nuestra página.");
};

// 2. Cambiar el color de fondo del encabezado al hacer scroll
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.backgroundColor = "#333"; // Cambia a un color más oscuro
    } else {
        header.style.backgroundColor = "#c07448"; // Vuelve al color original
    }
});

// 3. Desplazamiento suave al hacer clic en los enlaces del menú
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // Evita el comportamiento predeterminado
        const targetId = this.getAttribute('href').substring(1); // Obtiene el ID del objetivo
        const targetSection = document.getElementById(targetId); // Encuentra la sección
        targetSection.scrollIntoView({ behavior: 'smooth' }); // Desplazamiento suave
    });
});

// 4. Validar el formulario de contacto
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulario se envíe

    // Obtener los valores del formulario
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validar que los campos no estén vacíos
    if (name === "" || email === "" || message === "") {
        alert("Por favor, completa todos los campos del formulario.");
        return;
    }

    // Validar el formato del correo electrónico
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Por favor, ingresa un correo electrónico válido.");
        return;
    }

    // Si todo está bien, mostrar un mensaje de éxito
    alert("Gracias por contactarnos, " + name + ". Nos pondremos en contacto contigo pronto.");
    document.getElementById('contact-form').reset(); // Limpiar el formulario
});