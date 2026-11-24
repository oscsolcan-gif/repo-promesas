// Práctica Promesas (2.9): simulador de consulta a una API.
// Enunciado: fs_ft_octubre_26/02-modulo2-javascript-avanzado/2.9-practica-promesas.md

// ---------- Elementos del DOM ----------

/** @type {HTMLElement} Cabecera de la página */
const paginaDeusarios = document.querySelector('#paginaDeusarios');

/** @type {HTMLButtonElement} Botón que pide el usuario */
const boton = document.querySelector('#boton');

/** @type {HTMLElement} Contenedor donde se muestra la información */
const pedirUsuario = document.querySelector('#pedirUsuario');

/** @type {HTMLElement} Elemento de la lista para el nombre */
const pedirNombre = document.querySelector('#pedirNombre');

/** @type {HTMLElement} Elemento de la lista para el correo */
const pedirCorreo = document.querySelector('#pedirCorreo');

/** @type {HTMLElement} Párrafo para el mensaje de error */
const mensajeError = document.querySelector('#mensajeError');

// Pon esta variable a true para ver cómo se muestra el error (promesa rechazada)
const simularFallo = false;

// ---------- Promesa que simula la API ----------

/**
 * Simula una llamada a una API de usuarios.
 * La promesa se resuelve tras un retraso simulado con un usuario ficticio,
 * o se rechaza con un mensaje si el usuario no es válido.
 * @param {Boolean} [validar=true] Si es false la promesa se rechaza (reject)
 * @param {Number} [retraso=2000] Milisegundos de espera simulada
 * @returns {Promise<{nombre: String, correo: String}>} Promesa con el usuario ficticio
 * @example
 * llamarUsuario().then((usuario) => console.log(usuario.nombre));
 */
const llamarUsuario = (validar = true, retraso = 2000) => {

    // Usuario ficticio con el que se resuelve la promesa
    const usuarioValido = {
        nombre: "Juan López Garcia",
        correo: "juanlopez@gmail.com"
    };

    const promesa = new Promise((resolve, reject) => {

        // El setTimeout simula el tiempo que tarda el servidor en responder
        setTimeout(() => {
            if (validar) {
                resolve(usuarioValido);
            } else {
                reject("Tu usuario no está en la base de datos");
            }
        }, retraso);

    });

    return promesa;
};

// ---------- Mostrar resultado o error en el contenedor ----------

/**
 * Escribe los datos del usuario en el contenedor y borra cualquier error anterior.
 * @param {{nombre: String, correo: String}} usuario Usuario recibido de la promesa
 * @returns {void}
 */
const mostrarUsuario = (usuario) => {
    pedirNombre.textContent = `Nombre: ${usuario.nombre}`;
    pedirCorreo.textContent = `Correo: ${usuario.correo}`;
    mensajeError.textContent = "";
};

/**
 * Escribe el mensaje de error en el contenedor y borra los datos anteriores.
 * @param {String} error Motivo del rechazo de la promesa
 * @returns {void}
 */
const mostrarError = (error) => {
    pedirNombre.textContent = "";
    pedirCorreo.textContent = "";
    mensajeError.textContent = `Error: ${error}`;
};

// ---------- Evento del botón ----------

// Al hacer clic se pide el usuario y se maneja la promesa con .then() y .catch()
boton.addEventListener("click", () => {

    // Se desactiva el botón y se avisa de que se está esperando
    boton.disabled = true;
    pedirNombre.textContent = "Cargando usuario...";
    pedirCorreo.textContent = "";
    mensajeError.textContent = "";

    llamarUsuario(!simularFallo)
        .then((usuario) => {
            // La promesa se ha resuelto (resolve): se muestran los datos
            mostrarUsuario(usuario);
            boton.disabled = false;
        })
        .catch((error) => {
            // La promesa se ha rechazado (reject): se muestra el error
            mostrarError(error);
            boton.disabled = false;
        });
});
