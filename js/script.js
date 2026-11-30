const formulario = document.getElementById("contacto");
const respuesta = document.getElementById("respuesta");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    respuesta.textContent =
        `Gracias por tu mensaje, ${nombre}. Te responderemos lo antes posible.`;

    formulario.reset();

});