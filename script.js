/* ============================================================
   Alfarería Hispano Venezolana C.A — interacciones y animaciones
   Vanilla JS, sin dependencias. Respeta prefers-reduced-motion.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA_NUMBER = '584244092470'; // +58 424 409 2470 (WhatsApp de la fábrica)

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Año en el footer ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Barra de progreso de scroll ---------- */
  var progress = $('#progress');
  var header = $('#header');
  var toTop = $('#toTop');

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var doc = document.documentElement;
      var scrollTop = window.scrollY || doc.scrollTop;
      var height = doc.scrollHeight - window.innerHeight;
      var ratio = height > 0 ? Math.min(scrollTop / height, 1) : 0;
      if (progress) progress.style.transform = 'scaleX(' + ratio + ')';

      if (header) header.classList.toggle('scrolled', scrollTop > 12);
      if (toTop) toTop.classList.toggle('show', scrollTop > 600);

      // Parallax sutil en el hero
      if (!reduceMotion) {
        var blobs = $all('.blob');
        for (var i = 0; i < blobs.length; i++) {
          var speed = 0.04 + i * 0.02;
          blobs[i].style.transform = 'translate3d(0,' + (scrollTop * speed) + 'px,0)';
        }
        // (hero visual parallax handled separately)
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- Volver arriba ---------- */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Menú móvil ---------- */
  var navToggle = $('#navToggle');
  var navLinks = $('#navLinks');
  if (navToggle && navLinks) {
    function setMenu(open) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      navLinks.classList.toggle('open', open);
    }
    navToggle.addEventListener('click', function () {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    $all('a', navLinks).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    // Cerrar al hacer clic fuera
    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !navToggle.contains(e.target)) setMenu(false);
    });
  }

  /* ---------- Scroll suave para anclas internas ---------- */
  $all('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      // Enfocar sección para accesibilidad
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $all('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Hero: entrada por palabras ---------- */
  var hero = $('.hero');
  var heroTitle = $('#heroTitle');
  if (hero) {
    // Asignar índice a cada palabra para el stagger
    var words = $all('.word', hero);
    words.forEach(function (w, i) { w.style.setProperty('--i', i); });
    // Pequeño retardo para que la fuente cargue y se vea la animación
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { hero.classList.add('ready'); });
    });
    // Las palabras también deben verse sin JS / con reduced motion
    if (reduceMotion) hero.classList.add('ready');
  }

  /* ---------- Marquee duplicado (bucle infinito sin saltos) ---------- */
  var marqueeTrack = $('#marqueeTrack');
  if (marqueeTrack) {
    marqueeTrack.innerHTML = marqueeTrack.innerHTML + marqueeTrack.innerHTML;
  }

  /* ---------- Contadores animados ---------- */
  var counters = $all('.counter');
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-target')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var valEl = el.querySelector('.num-val') || el;

    // Estructura interna estable
    if (!el.querySelector('.num-val')) {
      el.innerHTML = '<span class="num-val">0</span><span class="suffix">' + suffix + '</span>';
      valEl = el.querySelector('.num-val');
    }

    if (reduceMotion) { valEl.textContent = target; return; }

    var duration = 1600;
    var start = null;
    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      valEl.textContent = Math.round(easeOut(p) * target);
      if (p < 1) window.requestAnimationFrame(step);
      else valEl.textContent = target;
    }
    window.requestAnimationFrame(step);
  }

  if (counters.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
    } else {
      var counterObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateCounter(entry.target); obs.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { counterObserver.observe(c); });
    }
  }

  /* ---------- Nav activa según sección ---------- */
  var sections = $all('main section[id]');
  var navAnchors = $all('.nav-links a[href^="#"]');
  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navAnchors.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { threshold: 0.5, rootMargin: '-20% 0px -55% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------- Ripple en botones ---------- */
  if (!reduceMotion) {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.btn');
      if (!btn) return;
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', function () { ripple.remove(); });
    });
  }

  /* ---------- Toast ---------- */
  var toast = $('#toast');
  var toastMsg = $('#toastMsg');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3500);
  }

  /* ---------- Formulario → WhatsApp ---------- */
  var form = $('#quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre = ($('#nombre', form).value || '').trim();
      var telefono = ($('#telefono', form).value || '').trim();
      var producto = ($('#producto', form).value || '').trim();
      var mensaje = ($('#mensaje', form).value || '').trim();

      // Validación simple
      var ok = true;
      [['#nombre', nombre], ['#telefono', telefono]].forEach(function (pair) {
        var field = $(pair[0], form);
        var valid = pair[1].length > 0;
        field.setAttribute('aria-invalid', String(!valid));
        field.style.borderColor = valid ? '' : 'var(--clay)';
        if (!valid) ok = false;
      });
      if (!ok) { showToast('Por favor completa nombre y teléfono.'); return; }

      var text =
        'Hola, soy ' + nombre + '.\n' +
        'Mi teléfono/WhatsApp es ' + telefono + '.\n' +
        'Me interesa: ' + producto + '.\n' +
        (mensaje ? 'Detalles del proyecto: ' + mensaje + '\n' : '') +
        '¿Me envían medidas, disponibilidad y precio?';

      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);

      showToast('Abriendo WhatsApp con tu mensaje…');
      // Abrir WhatsApp en nueva pestaña
      var win = window.open(url, '_blank', 'noopener');
      if (!win) { window.location.href = url; } // fallback si bloquea popups

      form.reset();
    });
  }

  /* ---------- Parallax sutil con el ratón en el hero (opcional) ---------- */
  var heroVisual = $('.hero-visual');
  if (hero && heroVisual && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.setProperty('--mx', px.toFixed(3));
      heroVisual.style.transform = 'translate3d(' + (px * -10) + 'px,' + (py * -10) + 'px,0)';
    });
    hero.addEventListener('mouseleave', function () {
      heroVisual.style.transform = '';
    });
  }

})();
