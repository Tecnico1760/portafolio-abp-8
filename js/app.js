/* ============================================================
   CURSOR PERSONALIZADO
   ============================================================ */
function initCursor() {
  const cursor = document.getElementById('vp-cursor');
  if (!cursor) return;

  document.addEventListener('mousemove', function(e) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });

  document.addEventListener('mousedown', function() {
    cursor.classList.add('click');
    cursor.classList.remove('hover');
  });
  document.addEventListener('mouseup', function() {
    cursor.classList.remove('click');
  });

  // Hover en elementos interactivos
  document.addEventListener('mouseover', function(e) {
    const el = e.target.closest('a, button, .vp-card, .project-card, .hobby-chip, .nav-link');
    if (el) cursor.classList.add('hover');
    else    cursor.classList.remove('hover');
  });
}

/* ============================================================
   SKILL BARS — IntersectionObserver
============================================================ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.pct + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(function(bar) { observer.observe(bar); });
}

/* ============================================================
   PARTÍCULAS MUSICALES (notas y símbolos flotantes)
============================================================ */
function initMusicParticles() {
  const symbols = ['♪', '♫', '♬', '♩', '🎸', '🎵', '★', '◆', '🎶', '♥️','🕹️'];
  const container = document.body;

  function createParticle() {
    const p = document.createElement('div');
    p.className = 'music-particle';
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left   = Math.random() * 100 + 'vw';
    p.style.bottom = '-2rem';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay   = (Math.random() * 4) + 's';
    p.style.fontSize = (.8 + Math.random() * .8) + 'rem';
    p.style.opacity  = '0';
    container.appendChild(p);
    setTimeout(function() { p.remove(); }, 14000);
  }

  // Genera partículas periódicamente
  setInterval(createParticle, 1800);
  createParticle();
}

/* ============================================================
   VUE 3 APP
============================================================ */
const { createApp, ref, reactive, computed, onMounted, nextTick } = Vue;

createApp({
  setup() {

    /* ══════════════════════════════════════════════
       ✏️  EDITA AQUÍ TODA TU INFORMACIÓN PERSONAL
       ══════════════════════════════════════════════ */

    // ✏️ Datos básicos
    const perfil = reactive({
      nick:           'Pato',              // Logo en la navbar
      nombre:         'Patricio',            // Línea 1 del hero
      apellido:       'Miranda',             // Línea 2 del hero (en dorado)
      nombreCompleto: 'Patricio Miranda Contreras',
      rol:            'Front-End Developer',  // Rol bajo el nombre
      ubicacion:      'Santiago, Chile',
      experiencia:    'En formación',         // O "2 años", etc.
      idiomas:        'Español · Inglés (B2)',
      // ✏️ Escribe aquí tu bio de 2-3 oraciones
      bio:            'Apasionado del desarrollo front-end y de crear experiencias web que combinen funcionalidad y estética. Siempre aprendiendo, siempre construyendo.',
      email:          'pmc9190@gmail.com',
      cvUrl:          '#',                    // ✏️ Link a tu CV en PDF
      // ✏️ Emoji que aparece en tu avatar (o reemplaza por <img> en el HTML)
      avatarEmoji:    '🎸',
    });

    // ✏️ Redes sociales
    const redes = reactive({
      github:   'https://github.com/Tecnico1760',
      linkedin: 'linkedin.com/in/patricio-miranda-contreras-885160381',
                       
    });

    // ✏️ Hobbies / intereses
    const hobbies = ref([
      '🎸 Rock Clásico',
      '🕹️ Atari / Retro Games',
      '📻 Bandas de los 80s',
      '☕ Café',
      '💻 Open Source',
      '🎞️ Peliculas',
      '🎶 Toda la Música',
      '🙎‍♂️ Arreglar cosas',

      // ✏️ Agrega o cambia tus hobbies aquí
    ]);

    // ✏️ Habilidades
    // Categorías disponibles: 'Frontend', 'Herramientas', 'Otros'
    const skills = ref([
      { nombre: 'HTML5',              pct: 90, cat: 'Frontend' },
      { nombre: 'CSS3 / SASS',        pct: 85, cat: 'Frontend' },
      { nombre: 'JavaScript ES6+',    pct: 80, cat: 'Frontend' },
      { nombre: 'Vue.js 3',           pct: 70, cat: 'Frontend' },
      { nombre: 'Bootstrap 5',        pct: 78, cat: 'Frontend' },
      { nombre: 'Git / GitHub',       pct: 80, cat: 'Herramientas' },
      { nombre: 'VS Code',            pct: 88, cat: 'Herramientas' },
      { nombre: 'Node.js (básico)',   pct: 50, cat: 'Otros' },
      { nombre: 'Responsive Design',  pct: 88, cat: 'Otros' },
      // ✏️ Agrega más con el mismo formato { nombre, pct, cat }
    ]);

    const categorias = computed(() => [...new Set(skills.value.map(s => s.cat))]);
    function skillsPorCat(cat) { return skills.value.filter(s => s.cat === cat); }

    // ✏️ Proyectos
    // anim: 'anim-pixels' | 'anim-wave' | 'anim-scan'  (animación en la card)
    const proyectos = ref([
      {
        id:     '001',
        icono:  '🕹️',                       // ✏️ Emoji representativo
        anim:   'anim-pixels',              // Animación estilo Atari
        titulo: 'Nombre del Proyecto',      // ✏️ Nombre real
        desc:   'Descripción breve de qué hace este proyecto, qué problema resuelve y qué aprendiste al construirlo.',
        tech:   ['HTML', 'CSS', 'JS'],      // ✏️ Stack usado
        github: '#',                        // ✏️ Link GitHub
        demo:   '#',                        // ✏️ Link demo en vivo
      },
      {
        id:     '002',
        icono:  '🎸',
        anim:   'anim-wave',
        titulo: 'Nombre del Proyecto',
        desc:   'Descripción breve de qué hace este proyecto, qué problema resuelve y qué aprendiste al construirlo.',
        tech:   ['Vue.js', 'Bootstrap', 'API'],
        github: '#',
        demo:   '#',
      },
      {
        id:     '003',
        icono:  '📻',
        anim:   'anim-scan',
        titulo: 'Nombre del Proyecto',
        desc:   'Descripción breve de qué hace este proyecto, qué problema resuelve y qué aprendiste al construirlo.',
        tech:   ['JavaScript', 'CSS Grid'],
        github: '#',
        demo:   '#',
      },
      {
        id:     '004',
        icono:  '🎵',
        anim:   'anim-pixels',
        titulo: 'Nombre del Proyecto',
        desc:   'Descripción breve de qué hace este proyecto, qué problema resuelve y qué aprendiste al construirlo.',
        tech:   ['React', 'Node.js'],
        github: '#',
        demo:   '#',
      },
      // ✏️ Agrega más proyectos con el mismo formato
    ]);

    // ✏️ Educación (el más reciente primero)
    const educacion = ref([
      {
        fecha:  '2025 — ACTUALIDAD',
        titulo: 'Desarrollo Front-End Trainé',     // ✏️
        lugar:  'Sence',           // ✏️
        desc:   'HTML, CSS, SCSS, JS, Bootstrap, Vue.js , Metodos y sistemas para la creacion de páginas Web',
      },
      {
        fecha:  '202X — 202X',
        titulo: 'Curso / Certificación',              // ✏️
        lugar:  'Udemy / Coursera / freeCodeCamp',    // ✏️
        desc:   'Descripción breve del curso y lo aprendido.',
      },
      {
        fecha:  '20XX — 20XX',
        titulo: 'Educación Secundaria / Técnica',     // ✏️
        lugar:  'Nombre del Colegio / Instituto',     // ✏️
        desc:   'Área de enfoque o descripción adicional si aplica.',
      },
      // ✏️ Agrega más ítems con el mismo formato
    ]);

    /* ══════════════════════════════════════
       Formulario de contacto (reactivo Vue)
    ══════════════════════════════════════ */
    const form = reactive({ nombre: '', email: '', mensaje: '' });
    const formEnviado = ref(false);
    const formError   = ref(false);

    function enviarFormulario() {
      // ✏️ CONECTA AQUÍ tu servicio de formularios
      // Opciones: Formspree (https://formspree.io)
      //           EmailJS   (https://www.emailjs.com)
      //           Netlify Forms
      //
      // Ejemplo con Formspree (reemplaza YOUR_FORM_ID):
      // fetch('https://formspree.io/f/YOUR_FORM_ID', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ nombre: form.nombre, email: form.email, mensaje: form.mensaje })
      // }).then(r => {
      //   if (r.ok) { formEnviado.value = true; }
      //   else      { formError.value   = true; }
      // });

      // Simulación mientras no tengas el servicio configurado:
      if (!form.nombre || !form.email || !form.mensaje) return;
      formEnviado.value = true;
      setTimeout(() => { formEnviado.value = false; }, 5000);
      form.nombre = ''; form.email = ''; form.mensaje = '';
    }

    /* ══════════════════════════════════════
       Lifecycle
    ══════════════════════════════════════ */
    onMounted(function() {
      initCursor();
      initMusicParticles();
      nextTick(function() { initSkillBars(); });

      // Easter egg en consola
      console.log(
        '%c\n 🎸 PORTFOLIO VINTAGE 80s 🎸 \n Si ves esto, eres un dev de los buenos.\n',
        'color: #DBC176; font-family: monospace; font-size: 14px; background: #2C1A0E; padding: 8px 16px;'
      );
    });

    return {
      perfil, redes, hobbies,
      skills, categorias, skillsPorCat,
      proyectos, educacion,
      form, formEnviado, formError, enviarFormulario,
    };
  }
  // Registrar Vuetify en la app Vue
}).use(Vuetify.createVuetify({
  theme: { defaultTheme: 'dark' }
})).mount('#app');
