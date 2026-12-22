(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var EN = doc.lang.indexOf('en') === 0;
  var WA = '50379281377';

  // Medición (Google Analytics y píxel de Meta, cargados en el <head>)
  // Cada evento lleva la campaña de origen (lead_source, lead_medium, lead_campaign, lead_content),
  // porque GA a veces pierde la atribución de la sesión (por ejemplo, desde el navegador de Instagram o Facebook)
  function medir(evento, datos) {
    try {
      datos = Object.assign({}, datos || {});
      if (ORIGEN.utm_source) {
        datos.lead_source = ORIGEN.utm_source;
        datos.lead_medium = ORIGEN.utm_medium || '';
        datos.lead_campaign = ORIGEN.utm_campaign || '';
        datos.lead_content = ORIGEN.utm_content || '';
      }
      if (window.gtag) gtag('event', evento, datos);
      if (window.fbq) fbq('track', evento === 'generate_lead' ? 'Lead' : 'Contact', datos);
    } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) medir('whatsapp_click', { link_text: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 60) });
  });

  // Origen de la visita (utm_* y referrer), guardado al entrar para adjuntarlo al correo del lead
  var ORIGEN = {};
  try {
    var q = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
      if (q.get(k)) ORIGEN[k] = q.get(k).slice(0, 100);
    });
    if (Object.keys(ORIGEN).length) {
      sessionStorage.setItem('hom_origen', JSON.stringify(ORIGEN));
      localStorage.setItem('hom_origen', JSON.stringify(ORIGEN));
    } else ORIGEN = JSON.parse(sessionStorage.getItem('hom_origen') || localStorage.getItem('hom_origen') || '{}');
    if (!ORIGEN.utm_source && document.referrer && document.referrer.indexOf(location.host) === -1) {
      ORIGEN.referrer = document.referrer.slice(0, 200);
    }
  } catch (e) {}

  // Copia de cada formulario por correo (Web3Forms), además de abrir WhatsApp
  var WEB3FORMS_KEY = 'af8211e0-fdb3-4dc1-abfa-46be35d38538';
  function enviarCorreo(form, formName) {
    try {
      var fd = new FormData(form);
      fd.append('access_key', WEB3FORMS_KEY);
      fd.append('subject', 'hōm web: ' + formName);
      fd.append('from_name', 'Web hōm');
      fd.append('idioma', EN ? 'Inglés' : 'Español');
      fd.append('pagina', location.pathname);
      Object.keys(ORIGEN).forEach(function (k) { fd.append(k, ORIGEN[k]); });
      fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd, keepalive: true }).catch(function () {});
    } catch (e) {}
  }

  function wa(text) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  // Header border and floating WhatsApp after the hero
  var head = document.querySelector('.site-head');
  var float = document.querySelector('.wa-float');
  var hero = document.querySelector('.hero');
  function onScroll() {
    var y = window.scrollY;
    if (head) head.classList.toggle('scrolled', y > 8);
    if (float && hero) float.classList.toggle('show', y > hero.offsetHeight * 0.8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Enlaces internos: encuadrar el título de la sección justo debajo del menú
  document.addEventListener('click', function (e) {
    var l = e.target.closest('a[href^="#"]');
    if (!l || l.getAttribute('href').length < 2) return;
    var t = document.getElementById(l.getAttribute('href').slice(1));
    if (!t) return;
    var h = t.querySelector('h1, h2') || t;
    if (t.getAttribute('role') === 'tabpanel') {
      var tab = document.querySelector('[role="tab"][aria-controls="' + t.id + '"]');
      if (tab) { tab.click(); h = tab.closest('[role="tablist"]') || tab; }
    }
    var pill = document.querySelector('.pill');
    var off = (pill ? pill.getBoundingClientRect().bottom : 0) + 24;
    e.preventDefault();
    window.scrollTo({ top: h.getBoundingClientRect().top + window.pageYOffset - off, behavior: 'smooth' });
    history.replaceState(null, '', l.getAttribute('href'));
  });

  // Menú desplegable "Programas"
  document.querySelectorAll('.nav-dd').forEach(function (dd) {
    var b = dd.querySelector('.nav-dd__btn');
    b.addEventListener('click', function () { var o = dd.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) { dd.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
  });

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
  }

  // Forms compose a WhatsApp message (no backend in this unpublished build)
  function val(form, name) {
    var el = form.elements[name];
    if (!el) return '';
    if (el.length && !el.tagName) { for (var i = 0; i < el.length; i++) if (el[i].checked) return el[i].value; return ''; }
    return (el.value || '').trim();
  }
  function setError(form, field, msg) {
    var input = form.elements[field];
    var out = form.querySelector('[data-err="' + field + '"]');
    if (input && input.setAttribute) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (out) out.textContent = msg || '';
    return !msg;
  }

  document.querySelectorAll('form[data-wa]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var loc = val(form, 'ubicacion');
      var ok = setError(form, 'ubicacion', loc ? '' : (EN ? 'Tell us the neighborhood or city so we can prepare your analysis.' : 'Escribe la colonia o ciudad para preparar tu análisis.'));
      if (form.elements.nombre) {
        var n = val(form, 'nombre');
        ok = setError(form, 'nombre', n ? '' : (EN ? 'Tell us your name.' : 'Escribe tu nombre.')) && ok;
      }
      if (form.elements.telefono) {
        var t = val(form, 'telefono');
        ok = setError(form, 'telefono', t.replace(/\D/g, '').length >= 8 ? '' : (EN ? 'Enter your phone or WhatsApp number.' : 'Escribe tu teléfono o WhatsApp.')) && ok;
      }
      if (form.elements.correo) {
        var c = val(form, 'correo');
        ok = setError(form, 'correo', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) ? '' : (EN ? 'Enter a valid email.' : 'Escribe un correo válido.')) && ok;
      }
      if (!ok) { var bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); return; }

      var parts = [];
      var name = val(form, 'nombre');
      if (EN) {
        parts.push('Hi hōm! ' + (name ? 'I\'m ' + name + '. ' : '') + 'I\'d like a free analysis for my property.');
        parts.push('Location: ' + loc);
        if (val(form, 'tipo')) parts.push('Type: ' + val(form, 'tipo'));
        if (val(form, 'cuartos')) parts.push('Bedrooms: ' + val(form, 'cuartos'));
        if (val(form, 'estado')) parts.push('Today it is: ' + val(form, 'estado'));
        if (val(form, 'interes')) parts.push('Interested in: ' + val(form, 'interes'));
        if (val(form, 'telefono')) parts.push('Phone: ' + val(form, 'telefono'));
        if (val(form, 'correo')) parts.push('Email: ' + val(form, 'correo'));
        if (val(form, 'mensaje')) parts.push(val(form, 'mensaje'));
      } else {
        parts.push('¡Hola hōm! ' + (name ? 'Soy ' + name + '. ' : '') + 'Quiero el análisis gratis de mi propiedad.');
        parts.push('Ubicación: ' + loc);
        if (val(form, 'tipo')) parts.push('Tipo: ' + val(form, 'tipo'));
        if (val(form, 'cuartos')) parts.push('Cuartos: ' + val(form, 'cuartos'));
        if (val(form, 'estado')) parts.push('Hoy está: ' + val(form, 'estado'));
        if (val(form, 'interes')) parts.push('Me interesa: ' + val(form, 'interes'));
        if (val(form, 'telefono')) parts.push('Teléfono: ' + val(form, 'telefono'));
        if (val(form, 'correo')) parts.push('Correo: ' + val(form, 'correo'));
        if (val(form, 'mensaje')) parts.push(val(form, 'mensaje'));
      }
      window.open(wa(parts.join('\n')), '_blank', 'noopener');
      enviarCorreo(form, EN ? 'Owner enquiry (EN)' : 'Propietario interesado');
      medir('generate_lead', { form_name: EN ? 'analysis_en' : 'analisis' });
    });
    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) setError(form, e.target.name, '');
    });
  });
})();
