// Seleccionar elementos del DOM
const btnOpen = document.querySelector('.btn-open');
const btnClose = document.querySelector('.btn-close');
const modalOverlay = document.querySelector('#modalOverlay');
const registroForm = document.querySelector('#registroForm');
const btnCloseModalAction = document.querySelector('.btn-close-modal');
const registrationFormContent = document.querySelector('#registrationForm');
const successMessageContent = document.querySelector('#successMessage');

/**
 * Función para abrir el modal, mostrando siempre el formulario primero
 */
function openModal() {
    // Asegurarse de que el formulario esté visible y el mensaje de éxito oculto
    registrationFormContent.classList.add('active-content');
    successMessageContent.classList.remove('active-content');

    modalOverlay.classList.add('active');
    // Prevenir scroll del body cuando el modal está abierto
    document.body.style.overflow = 'hidden';
}

/**
 * Función para cerrar el modal
 */
function closeModal() {
    modalOverlay.classList.remove('active');
    // Restaurar scroll del body
    document.body.style.overflow = '';
    // Opcional: Resetear el formulario después de cerrar (para la próxima apertura)
    registroForm.reset();
}

/**
 * Función para mostrar el mensaje de éxito
 */
function showSuccessMessage() {
    registrationFormContent.classList.remove('active-content');
    successMessageContent.classList.add('active-content');
}

// Event listener para abrir el modal
btnOpen.addEventListener('click', openModal);

// Event listener para cerrar el modal con el botón X
btnClose.addEventListener('click', closeModal);

// Event listener para cerrar el modal con el botón "Entendido" del mensaje de éxito
btnCloseModalAction.addEventListener('click', closeModal);

// Event listener para enviar el formulario
registroForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita el envío estándar del formulario y la recarga de la página

    // Aquí se simularía el envío de datos (ej. a una API)
    console.log('Datos del formulario capturados y listos para enviar:');
    console.log('Nombre:', document.getElementById('nombre').value);
    console.log('Carnet:', document.getElementById('carnet').value);
    console.log('Ciudad:', document.getElementById('ciudad').value);
    console.log('Carrera:', document.getElementById('carrera').value);

    // Muestra el mensaje de éxito
    showSuccessMessage();
});

// Event listener para cerrar el modal al hacer clic en el overlay (fuera del modal)
modalOverlay.addEventListener('click', (e) => {
    // Verificar que el clic fue en el overlay y no en el modal
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Event listener para cerrar el modal con la tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

// Prevenir que los clics dentro del modal cierren el modal
document.querySelector('.modal').addEventListener('click', (e) => {
    e.stopPropagation();
});