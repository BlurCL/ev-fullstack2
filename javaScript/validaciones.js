
document.getElementById("formRegistro").addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let edad = parseInt(document.getElementById("edad").value);
    let email = document.getElementById("email").value;
    let codigo = document.getElementById("codigo").value;
    let mensaje = "";

    if (edad >= 50) {
        mensaje += "🎉 Descuento del 50% por tener más de 50 años.<br>";
    }

    if (codigo.toUpperCase() === "FELICES50") {
        mensaje += " Descuento del 10% de por vida por código FELICES50.<br>";
    }

    if (email.endsWith("@duocuc.cl")) {
        mensaje += "¡Felicidades! Obtienes una torta gratis en tu cumpleaños.<br>";
    }

    if (mensaje === "") {
        mensaje = "Registro exitoso. Bienvenido/a " + nombre + "!";
    }

    document.getElementById("mensajeRegistro").innerHTML = mensaje;
});


