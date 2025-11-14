// app.js (CÓDIGO REPARADO Y CONSOLIDADO)
// Espera a que el DOM esté completamente cargado (Función Ready)
document.addEventListener('DOMContentLoaded', () => {

  // ----- Menú hamburguesa (Función de navegación) -----
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Cierra al clickear un link (móvil)
    nav.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }


  // ----- Link activo (Marca el enlace de la página actual) -----
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#site-nav a').forEach(a => {
    if (a.getAttribute('href') === here) a.classList.add('active');
  });

  // ----- Animaciones de entrada (.reveal y .card) -----
  const revealEls = document.querySelectorAll('.reveal, .card');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }


  // =================================================================
  // FUNCIONALIDADES ADICIONALES (Tema Oscuro y Resaltado)
  // =================================================================


  // ----- TEMA OSCURO (Local Storage y Manipulación de Clases) -----
  const temaToggle = document.getElementById('tema-toggle');
  const CLASE_TEMA_OSCURO = 'tema-oscuro';
  const LLAVE_LOCAL_STORAGE = 'sp-tema'; 

  // A. APLICAR TEMA AL CARGAR (Local Storage: La Memoria)
  const temaGuardado = localStorage.getItem(LLAVE_LOCAL_STORAGE);

  if (temaGuardado === CLASE_TEMA_OSCURO) {
    document.body.classList.add(CLASE_TEMA_OSCURO);
  }

  // B. MANEJAR EL CLIC (Eventos: La Acción)
  if (temaToggle) {
    temaToggle.addEventListener('click', () => {
      // Alterna la clase en el <body> (cambio visual)
      const estaOscuro = document.body.classList.toggle(CLASE_TEMA_OSCURO);

      // Guarda la preferencia en localStorage
      if (estaOscuro) {
        localStorage.setItem(LLAVE_LOCAL_STORAGE, CLASE_TEMA_OSCURO);
      } else {
        localStorage.removeItem(LLAVE_LOCAL_STORAGE); 
      }
    });
  }


  // ----- RESALTADO CON DOM Y EVENTOS (Highlight) -----
  // Selecciona todas las tarjetas para el efecto
  var tarjetas = document.querySelectorAll('.card'); 
  
  // Itera sobre el array de elementos (forEach)
  tarjetas.forEach(function(target) {
      
      // Escucha cuando el ratón entra (mouseover)
      target.addEventListener("mouseover", function() {
          // 'this' hace referencia a la tarjeta que el mouse toca
          this.classList.add("highlight-sp"); 
      });

      // Escucha cuando el ratón sale (mouseleave)
      target.addEventListener("mouseleave", function() {
          this.classList.remove("highlight-sp");
      });
  });


  // =================================================================
  // VALIDACIÓN DEL FORMULARIO (Código existente)
  // =================================================================

  const form = document.getElementById('episode-form');
  const formMessage = document.getElementById('form-message');

  if (form) {
    // Asegurarse de seleccionar todos los campos relevantes
    const requiredFields = form.querySelectorAll('input[required]:not([type="checkbox"]), select[required], textarea[required], input[type="checkbox"][required]');

    // Función para validar un campo y dar feedback (MEJORADA PARA NUEVOS CAMPOS)
    const validateField = (field) => {
      let isValid = true;
      let errorMessage = ''; 

      // Obtener el div de error específico para el campo
      const errorDiv = document.getElementById(field.id + '-error');
      
      // 1. Validación general (required, minlength, etc., usando la API de HTML5)
      // Especialmente importante para select y textareas.
      if (field.type === 'checkbox') {
          if (!field.checked) {
              isValid = false;
              errorMessage = 'Debes aceptar los términos para enviar la idea.';
          }
      } else if (field.tagName === 'SELECT') {
          if (field.value === "") { // Si no ha seleccionado nada
              isValid = false;
              errorMessage = 'Por favor, selecciona una opción.';
          }
      } else { // Para inputs de texto y textareas
          if (!field.checkValidity()) {
              isValid = false;
              // Usar el mensaje predeterminado del navegador si no hay uno específico
              errorMessage = field.validationMessage || `Faltan caracteres (mínimo ${field.getAttribute('minlength') || 1}).`;
          }
      }
      
      // 2. Validación Específica para el Email (que contenga @)
      if (field.id === 'email' && field.value.length > 0 && !field.value.includes('@')) {
        isValid = false;
        errorMessage = 'El email debe contener el símbolo "@".';
      }

      // 3. Validación Específica para el Teléfono (solo números)
      // La expresión regular /^\d+$/ verifica que la cadena contenga SOLO dígitos (0-9)
      if (field.id === 'phone' && field.value.length > 0) {
        const phoneRegex = /^\d+$/;
        if (!phoneRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'El teléfono solo debe contener números.';
        }
      }
      
      // 4. Retroalimentación visual
      if (isValid) {
        field.classList.remove('error');
        if (errorDiv) errorDiv.style.display = 'none';
      } else {
        field.classList.add('error'); // MARCA LA CASILLA MALA CON ROJO
        if (errorDiv) {
            errorDiv.textContent = errorMessage; // Muestra el mensaje de error específico
            errorDiv.style.display = 'block';
        }
      }

      return isValid;
    };

    // Validación en tiempo real (Retroalimentación inmediata)
    requiredFields.forEach(field => {
      // Para inputs y textareas, validar al escribir
      if (field.type !== 'checkbox' && field.tagName !== 'SELECT') {
        field.addEventListener('input', () => validateField(field));
      } else if (field.tagName === 'SELECT') {
          field.addEventListener('change', () => validateField(field)); // Validar al cambiar selección
      } else if (field.type === 'checkbox') {
          field.addEventListener('change', () => validateField(field)); // Validar al marcar/desmarcar
      }
    });

    // Envío del formulario
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Detener el envío por defecto
      let formIsValid = true;

      // Validar todos los campos antes de enviar
      requiredFields.forEach(field => {
        // Asegurarse de que el formulario no se envíe si hay un campo inválido
        if (!validateField(field)) {
          formIsValid = false;
        }
      });

      // Si es válido, simular el envío
      if (formIsValid) {
        formMessage.style.color = 'green';
        formMessage.textContent = '¡Idea enviada! Los creadores de South Park la están revisando';
        form.reset(); // Limpiar el formulario después del éxito
        // Ocultar mensajes de error si estaban visibles
        document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.form-group input.error, .form-group select.error, .form-group textarea.error').forEach(el => el.classList.remove('error'));
        
        // Nielsen: Visibilidad - Mostrar el mensaje del sistema
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);

      } else {
        formMessage.style.color = 'red';
        formMessage.textContent = '¡ALERTA! Por favor, corrige los campos marcados en rojo antes de enviar. ¡Necesitamos todos los detalles!';
      }
    });
  }

}); // Cierre del DOMContentLoaded
 // Cierre del DOMContentLoaded
/* var backgroundColor= document.querySelector(backgroundColor)
p.style.backgroundColor= "lightblue" */

// var p = document.querySelector("p")
// p.innerHTML= "Bienvenidos a mi sitio web sobre South Park. Aquí encontrarás información sobre los personajes, episodios y mucho más. ¡Disfruta tu visita!"
// var p = document.querySelector("p")
// p.innerHTML= "<a href>hola<a>"

// var a = document.querySelector("a")
// a.getAttribute("href")= "https://es.wikipedia.org/wiki/South_Park"

