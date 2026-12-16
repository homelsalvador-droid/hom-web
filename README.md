# Sitio web de hōm

Página de una sola pantalla para captar propietarios. No necesita instalar nada: es `index.html` más la carpeta `img/`.

## Qué editar antes de publicar
En `index.html`, dentro de `<script>` al final, en el bloque "EDITA AQUÍ":
- `WHATSAPP`: tu número con código de país, sin + ni espacios (ej. 50370000000).
- `POTENCIAL`: el ingreso anual estimado con hōm por zona y tipo, que usa la calculadora.

También hay que cambiar:
- Los casos de "Antes y después" y los testimonios (hoy son de ejemplo).
- Los rangos de ingreso de la tabla "Renta corta vs. renta tradicional".
- Las fotos: guárdalas en `img/` y cambia los bloques `class="photo"` por `class="photo img" style="background-image:url(img/tu-foto.jpg)"`.
- La frase "Aceptamos solo 3 propiedades nuevas al mes" si no aplica.

## Versión en inglés
Desde la web 2026 (diciembre de 2026), `index.html` y `en/index.html` se editan a mano: si cambias un texto en español, cambia también su versión en inglés. Ambas usan los mismos `styles.css`, `app.js` y `page.js` de la raíz.

Los scripts de `tools/` (build_en, build_escalon, build_blog) quedaron desactivados porque dependían del diseño anterior; `/blog/` y `/escalon/` conservan ese diseño hasta que se rehagan.
