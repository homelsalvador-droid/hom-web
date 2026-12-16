(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var EN = doc.lang.indexOf('en') === 0;
  var WA = '50379281377';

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
        if (val(form, 'correo')) parts.push('Email: ' + val(form, 'correo'));
        if (val(form, 'mensaje')) parts.push(val(form, 'mensaje'));
      } else {
        parts.push('¡Hola hōm! ' + (name ? 'Soy ' + name + '. ' : '') + 'Quiero el análisis gratis de mi propiedad.');
        parts.push('Ubicación: ' + loc);
        if (val(form, 'tipo')) parts.push('Tipo: ' + val(form, 'tipo'));
        if (val(form, 'cuartos')) parts.push('Cuartos: ' + val(form, 'cuartos'));
        if (val(form, 'estado')) parts.push('Hoy está: ' + val(form, 'estado'));
        if (val(form, 'interes')) parts.push('Me interesa: ' + val(form, 'interes'));
        if (val(form, 'correo')) parts.push('Correo: ' + val(form, 'correo'));
        if (val(form, 'mensaje')) parts.push(val(form, 'mensaje'));
      }
      window.open(wa(parts.join('\n')), '_blank', 'noopener');
    });
    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) setError(form, e.target.name, '');
    });
  });
})();
