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
`en/index.html` se genera desde `index.html`. Después de cambiar la página en español, corre:

    python3 tools/build_en.py

Si cambiaste un texto, agrega su traducción en `tools/build_en.py` (lista `PARES`). El script avisa qué textos no encontró.

## Páginas por zona
`escalon/` se genera con `tools/build_escalon.py`. `san-benito/` y `antiguo-cuscatlan/` se generan con `tools/build_zonas.py` (para agregar otra zona, añade un dict a `ZONAS`). Si agregas una zona, súmala también a `sitemap.xml` y al enlace "Por zona" del mapa en `index.html` y `en/index.html`.
