/* =============================================
   TUMBES VIAJES & AVENTURA — main.js
   ============================================= */

// ── NAVBAR: efecto sombra al hacer scroll ──
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── FORMULARIO: validación y envío ──
function enviarFormulario() {
  const nombre  = document.getElementById('nombre').value.trim();
  const email   = document.getElementById('email').value.trim();
  const paquete = document.getElementById('paquete').value;

  // Validación básica
  if (!nombre) {
    alert('Por favor ingresa tu nombre completo.');
    document.getElementById('nombre').focus();
    return;
  }

  if (!email || !email.includes('@')) {
    alert('Por favor ingresa un correo electrónico válido.');
    document.getElementById('email').focus();
    return;
  }

  if (!paquete) {
    alert('Por favor selecciona un paquete de interés.');
    document.getElementById('paquete').focus();
    return;
  }

  // Ocultar formulario y mostrar mensaje de éxito
  document.getElementById('form-contenido').style.display = 'none';
  document.getElementById('form-success').style.display   = 'block';

  // (Opcional) Aquí podrías enviar los datos a un backend o servicio como EmailJS
  console.log('Solicitud enviada:', { nombre, email, paquete });
}

// ── SMOOTH SCROLL para enlaces internos ──
document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
  enlace.addEventListener('click', function (e) {
    const destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── ANIMACIÓN DE TARJETAS al entrar en el viewport ──
const tarjetas = document.querySelectorAll('.paquete-card');

const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.style.opacity    = '1';
      entrada.target.style.transform  = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

tarjetas.forEach(function (tarjeta) {
  tarjeta.style.opacity   = '0';
  tarjeta.style.transform = 'translateY(30px)';
  tarjeta.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observador.observe(tarjeta);
});
