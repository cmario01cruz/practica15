
const inputActividad = document.getElementById("actividad");
const btnAgregar = document.getElementById("btnAgregar");
const listaPendientes = document.getElementById("listaPendientes");
const mensaje = document.getElementById("mensaje");


btnAgregar.addEventListener("click", function() {

   
    const actividad = inputActividad.value.trim();

    
    if (actividad === "") {
        mensaje.textContent = "Por favor, escribe una actividad.";
        return;
    }

 
    const nuevoElemento = document.createElement("li");

    nuevoElemento.textContent = actividad;

 
    nuevoElemento.classList.add("pendiente");

    
    listaPendientes.append(nuevoElemento);


    inputActividad.value = "";

    mensaje.textContent = "";
});
