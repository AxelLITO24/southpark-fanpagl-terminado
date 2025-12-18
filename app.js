document.addEventListener('DOMContentLoaded', () => {

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#site-nav a').forEach(a => {
    if (a.getAttribute('href') === here) a.classList.add('active');
  });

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

  const temaToggle = document.getElementById('tema-toggle');
  const CLASE_TEMA_OSCURO = 'tema-oscuro';
  const LLAVE_LOCAL_STORAGE = 'sp-tema'; 

  const temaGuardado = localStorage.getItem(LLAVE_LOCAL_STORAGE);

  if (temaGuardado === CLASE_TEMA_OSCURO) {
    document.body.classList.add(CLASE_TEMA_OSCURO);
  }

  if (temaToggle) {
    temaToggle.addEventListener('click', () => {
      const estaOscuro = document.body.classList.toggle(CLASE_TEMA_OSCURO);

      if (estaOscuro) {
        localStorage.setItem(LLAVE_LOCAL_STORAGE, CLASE_TEMA_OSCURO);
      } else {
        localStorage.removeItem(LLAVE_LOCAL_STORAGE); 
      }
    });
  }

  var tarjetas = document.querySelectorAll('.card'); 
  
  tarjetas.forEach(function(target) {
      target.addEventListener("mouseover", function() {
          this.classList.add("highlight-sp"); 
      });

      target.addEventListener("mouseleave", function() {
          this.classList.remove("highlight-sp");
      });
  });

  const form = document.getElementById('episode-form');
  const formMessage = document.getElementById('form-message');

  if (form) {
    const requiredFields = form.querySelectorAll('input[required]:not([type="checkbox"]), select[required], textarea[required], input[type="checkbox"][required]');

    const validateField = (field) => {
      let isValid = true;
      let errorMessage = ''; 

      const errorDiv = document.getElementById(field.id + '-error');
      
      if (field.type === 'checkbox') {
          if (!field.checked) {
              isValid = false;
              errorMessage = 'Debes aceptar los términos para enviar la idea.';
          }
      } else if (field.tagName === 'SELECT') {
          if (field.value === "") { 
              isValid = false;
              errorMessage = 'Por favor, selecciona una opción.';
          }
      } else { 
          if (!field.checkValidity()) {
              isValid = false;
              errorMessage = field.validationMessage || `Faltan caracteres (mínimo ${field.getAttribute('minlength') || 1}).`;
          }
      }
      
      if (field.id === 'email' && field.value.length > 0 && !field.value.includes('@')) {
        isValid = false;
        errorMessage = 'El email debe contener el símbolo "@".';
      }

      if (field.id === 'phone' && field.value.length > 0) {
        const phoneRegex = /^\d+$/;
        if (!phoneRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'El teléfono solo debe contener números.';
        }
      }
      
      if (isValid) {
        field.classList.remove('error');
        if (errorDiv) errorDiv.style.display = 'none';
      } else {
        field.classList.add('error'); 
        if (errorDiv) {
            errorDiv.textContent = errorMessage; 
            errorDiv.style.display = 'block';
        }
      }

      return isValid;
    };

    requiredFields.forEach(field => {
      if (field.type !== 'checkbox' && field.tagName !== 'SELECT') {
        field.addEventListener('input', () => validateField(field));
      } else if (field.tagName === 'SELECT') {
          field.addEventListener('change', () => validateField(field)); 
      } else if (field.type === 'checkbox') {
          field.addEventListener('change', () => validateField(field)); 
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault(); 
      let formIsValid = true;

      requiredFields.forEach(field => {
        if (!validateField(field)) {
          formIsValid = false;
        }
      });

      if (formIsValid) {
        formMessage.style.color = 'green';
        formMessage.textContent = '¡Idea enviada! Los creadores de South Park la están revisando';
        form.reset(); 
        document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.form-group input.error, .form-group select.error, .form-group textarea.error').forEach(el => el.classList.remove('error'));
        
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);

      } else {
        formMessage.style.color = 'red';
        formMessage.textContent = '¡ALERTA! Por favor, corrige los campos marcados en rojo antes de enviar. ¡Necesitamos todos los detalles!';
      }
    });
  }

});

// var a = document.querySelector("a")
// a.getAttribute("href")= "https://es.wikipedia.org/wiki/South_Park"


