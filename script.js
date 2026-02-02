const boton = document.getElementById("botonSaludo");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click",() => {
    mensaje.textContent = "Gracias por visitar mi web!!";
});