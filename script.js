function enviarFormulario() {
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const mensaje = document.getElementById("mensaje").value;

    if (nombre && correo && mensaje) {
        alert(`Gracias por tu mensaje, ${nombre}. ¡Te responderé pronto!`);
        return false;
    }

    alert("Por favor completa todos los campos.");
    return false;
}


