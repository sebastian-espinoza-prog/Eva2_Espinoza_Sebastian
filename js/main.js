// ============================================
// MUNICIPALIDAD DE CHOLCHOL - main.js
// ============================================

document.addEventListener('DOMContentLoaded', function() {

  // ============================================
  // DATOS DE NOTICIAS
  // ============================================
  const noticias = [
    {
      id: 1,
      titulo: "100 jóvenes de Cholchol reciben becas municipales",
      categoria: "educacion",
      fecha: "15 Abril 2025",
      descripcion: "El municipio benefició a 100 estudiantes de educación superior con becas para apoyar sus estudios."
    },
    {
      id: 2,
      titulo: "Festival Cultural Mapuche en Cholchol",
      categoria: "cultura",
      fecha: "20 Abril 2025",
      descripcion: "La comuna celebra su patrimonio cultural con actividades tradicionales para toda la familia."
    },
    {
      id: 3,
      titulo: "Nueva campaña de vacunación en la comuna",
      categoria: "salud",
      fecha: "25 Abril 2025",
      descripcion: "El municipio en conjunto con el CESFAM realizará jornadas de vacunación gratuitas."
    },
    {
      id: 4,
      titulo: "Renovación de patentes de alcoholes 2026",
      categoria: "cultura",
      fecha: "01 Mayo 2025",
      descripcion: "Período de renovación abierto de Enero a Junio 2026 para todos los establecimientos."
    },
    {
      id: 5,
      titulo: "Programa de apoyo a adultos mayores",
      categoria: "salud",
      fecha: "05 Mayo 2025",
      descripcion: "Nueva iniciativa municipal para mejorar la calidad de vida de los adultos mayores de la comuna."
    },
    {
      id: 6,
      titulo: "Concurso de arte escolar 2025",
      categoria: "educacion",
      fecha: "10 Mayo 2025",
      descripcion: "Estudiantes de la comuna podrán participar en el concurso anual de expresión artística."
    }
  ];

  // ============================================
  // CERRAR ALERTA
  // ============================================
  const btnCerrarAlerta = document.getElementById('btnCerrarAlerta');
  const alerta = document.getElementById('alerta-bienvenida');

  if (btnCerrarAlerta && alerta) {
    btnCerrarAlerta.addEventListener('click', function () {
      alerta.style.opacity = '0';
      alerta.style.transition = 'opacity 0.4s ease';
      setTimeout(function () {
        alerta.remove();
      }, 400);
    });
  }

  // ============================================
  // HOVER Y CLICK EN TARJETAS SERVICIO
  // ============================================
  const tarjetasServicio = document.querySelectorAll('.card-servicio');

  tarjetasServicio.forEach(function (tarjeta) {
    tarjeta.addEventListener('mouseenter', function () {
      const infoExtra = tarjeta.querySelector('.info-extra');
      infoExtra.textContent = tarjeta.getAttribute('data-info');
      infoExtra.classList.add('fade-in');
    });

    tarjeta.addEventListener('mouseleave', function () {
      const infoExtra = tarjeta.querySelector('.info-extra');
      infoExtra.textContent = '';
      infoExtra.classList.remove('fade-in');
    });

    tarjeta.addEventListener('click', function () {
      tarjetasServicio.forEach(t => t.style.backgroundColor = '');
      tarjeta.style.backgroundColor = '#e8f0fe';
    });

    tarjeta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        tarjeta.click();
      }
    });
  });

  // ============================================
  // NOTICIAS Y FILTROS
  // ============================================
  function renderizarNoticias(categoria) {
    const contenedor = document.getElementById('contenedor-noticias');
    contenedor.innerHTML = '';

    const noticiasFiltradas = categoria === 'todas'
      ? noticias
      : noticias.filter(function(n) {
          return n.categoria === categoria;
        });

    noticiasFiltradas.forEach(function (noticia) {
      const col = document.createElement('div');
      col.className = 'col-md-6 col-lg-4';
      col.innerHTML = `
        <article class="card-noticia fade-in" aria-label="Noticia: ${noticia.titulo}">
          <div class="card-noticia-body">
            <span class="badge-categoria">${noticia.categoria}</span>
            <h3>${noticia.titulo}</h3>
            <p class="text-muted small">📅 ${noticia.fecha}</p>
            <p>${noticia.descripcion}</p>
            <button class="btn-leer-mas" data-id="${noticia.id}">Leer más →</button>
          </div>
        </article>
      `;
      contenedor.appendChild(col);
    });

    document.querySelectorAll('.btn-leer-mas').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.textContent === 'Leer más →') {
          btn.textContent = '✓ Leído';
          btn.style.backgroundColor = '#27ae60';
          btn.style.color = 'white';
        } else {
          btn.textContent = 'Leer más →';
          btn.style.backgroundColor = '';
          btn.style.color = '';
        }
      });
    });
  }

  // Carga inicial
  renderizarNoticias('todas');

  // Botones filtro
  const btnsFiltro = document.querySelectorAll('.btn-filtro');
  btnsFiltro.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btnsFiltro.forEach(b => b.classList.remove('activo'));
      btn.classList.add('activo');
      renderizarNoticias(btn.getAttribute('data-categoria'));
    });
  });

  // ============================================
  // VALIDACIÓN FORMULARIO
  // ============================================
  function esEmailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function mostrarError(inputId, errorId) {
    document.getElementById(inputId).classList.add('error');
    document.getElementById(inputId).classList.remove('valido');
    document.getElementById(errorId).style.display = 'block';
  }

  function mostrarValido(inputId, errorId) {
    document.getElementById(inputId).classList.remove('error');
    document.getElementById(inputId).classList.add('valido');
    document.getElementById(errorId).style.display = 'none';
  }

  document.getElementById('nombre').addEventListener('input', function () {
    this.value.trim().length < 3
      ? mostrarError('nombre', 'error-nombre')
      : mostrarValido('nombre', 'error-nombre');
  });

  document.getElementById('email').addEventListener('input', function () {
    !esEmailValido(this.value.trim())
      ? mostrarError('email', 'error-email')
      : mostrarValido('email', 'error-email');
  });

  document.getElementById('asunto').addEventListener('input', function () {
    this.value.trim().length < 3
      ? mostrarError('asunto', 'error-asunto')
      : mostrarValido('asunto', 'error-asunto');
  });

  document.getElementById('mensaje').addEventListener('input', function () {
    this.value.trim().length < 10
      ? mostrarError('mensaje', 'error-mensaje')
      : mostrarValido('mensaje', 'error-mensaje');
  });

  document.getElementById('formContacto').addEventListener('submit', function (e) {
    e.preventDefault();
    let hayErrores = false;

    if (document.getElementById('nombre').value.trim().length < 3) {
      mostrarError('nombre', 'error-nombre'); hayErrores = true;
    } else { mostrarValido('nombre', 'error-nombre'); }

    if (!esEmailValido(document.getElementById('email').value.trim())) {
      mostrarError('email', 'error-email'); hayErrores = true;
    } else { mostrarValido('email', 'error-email'); }

    if (document.getElementById('asunto').value.trim().length < 3) {
      mostrarError('asunto', 'error-asunto'); hayErrores = true;
    } else { mostrarValido('asunto', 'error-asunto'); }

    if (document.getElementById('mensaje').value.trim().length < 10) {
      mostrarError('mensaje', 'error-mensaje'); hayErrores = true;
    } else { mostrarValido('mensaje', 'error-mensaje'); }

    if (!hayErrores) {
      const exito = document.getElementById('mensajeExito');
      exito.style.display = 'block';
      exito.classList.add('fade-in');
      this.reset();
      document.querySelectorAll('.valido').forEach(el => el.classList.remove('valido'));
      setTimeout(function () { exito.style.display = 'none'; }, 5000);
    }
  });

  // ============================================
  // SCROLL NAVBAR
  // ============================================
  window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
    }
  });

}); // fin DOMContentLoaded