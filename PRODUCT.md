# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
En orden de prioridad (confirmado por Chris, diciembre 2026):

1. **Salvadoreños en el exterior (diáspora, sobre todo EE. UU.)** con inversiones inmobiliarias en El Salvador: apartamentos o casas en San Salvador y la costa que hoy están vacíos, en renta tradicional o mal gestionados en Airbnb. No pueden supervisar la propiedad en persona; necesitan confiar en quien la opera a distancia.
2. **Propietarios residentes en El Salvador** con el mismo tipo de inversión, que quieren más ingreso sin dedicarle tiempo.
3. **Realtors** (prioridad menor): refieren propiedades a cambio de una comisión por referido.

Audiencia secundaria del blog: personas que están pensando comprar para invertir.

## Product Purpose
hōm administra propiedades en renta corta (Airbnb) en El Salvador de principio a fin: análisis, anuncio, precios, huéspedes, limpieza y mantenimiento. También ofrece renta fija (rent to rent), donde hōm le alquila la propiedad al dueño.

La web existe para dos cosas:
- Que el visitante sienta **confianza** de que hōm es un negocio formal y serio.
- **Generar leads** de propietarios: formulario de análisis gratis o mensaje por WhatsApp. Ese es el éxito.

## Positioning
- **Decisiones con datos**: precios, ocupación y rentabilidad medidos cada mes; comparaciones contra AirDNA con fuente y fecha.
- **Ojo al detalle**: cada propiedad se revisa después de cada estancia.
- **Equipo funcional propio** para limpieza, mantenimiento y atención al huésped.
- **5 años de experiencia** como anfitriones (la web actual dice 4; hay que actualizarlo).

Además, ya en la web: Airbnb le paga directo al propietario (hōm nunca toca su dinero) y no hay permanencia.

## Operating Context
- El dueño de la diáspora evalúa desde el celular, lejos, muchas veces por recomendación; todo el trato posterior es por WhatsApp y videollamada, con un reporte mensual.
- Zonas: Colonia Escalón, Masferrer, San Benito, Antiguo Cuscatlán, Lomas de San Francisco y la costa (Acajutla).
- Prueba social externa: perfil de Airbnb (4.92 ★, 479 reseñas) e Instagram @hom.latam, TikTok @homlatam, Facebook.

## Capabilities and Constraints
- Sitio estático (HTML/CSS/JS sin framework) publicado en GitHub Pages en homlatam.com.
- Bilingüe español/inglés. El español es la fuente: `en/index.html` se genera con `tools/build_en.py`; `escalon/` y el blog también tienen scripts en `tools/`.
- Páginas: inicio (`index.html`), Escalón (`escalon/`), blog (`blog/`, `en/blog/`).
- Planes por comisión: Básico 10 %, Completo 16 %, Premium 25 %; renta fija; programa de referidos para realtors ($500).
- Formularios de análisis y de referidos, botón de WhatsApp, Google Analytics y Meta Pixel.
- La frase "Aceptamos solo 3 propiedades nuevas al mes" no es necesaria; se puede quitar.

## Brand Commitments
- **Marca 2026 de Seven Studio, obligatoria e intocable.** Guía: `/mnt/project-files/marca-2026/hom-guia-de-marca-2026.pdf`; logos, iconos, patrón y tipografías en `/mnt/project-files/marca-2026/`. Reemplaza a la guía anterior (Poppins, verde salvia) y a los logos viejos del sitio.
  - Colores: Navy #011D32 · Crema #F9F5ED · Azul #6A8CA8 · Naranja #EC5028 solo como acento.
  - Tipografías: Barlow (títulos) · Helvetica (subtítulos y texto) · Aminute solo en el logotipo.
- Nombre siempre "hōm", en minúscula y con macrón.
- Voz: cercana y directa, de tú, honesta (por ejemplo, "si tu propiedad rinde más en renta tradicional, te lo diremos").

## Evidence on Hand
- Casos reales: Masferrer 705 (de $9,000 a $29,036 el primer año; #2 de 112 en Masferrer Norte), Panorama 306 ($28,200), Panorama A209 ($36,691 netos en 12 meses, +41 % vs. Escalón Media). Fuentes AirDNA citadas en la página.
- Testimonios reales de propietarios (Alejandro Acuña, Héctor Pleites, Jorge Cáceres) y de huéspedes de Airbnb.
- Fotos reales de propiedades en `img/`.
- No inventar cifras, testimonios, clientes ni garantías de ingreso. Toda cifra lleva fuente.

## Product Principles
1. **La confianza antes que la venta**: cada sección debe hacer ver a hōm como un negocio formal, con datos verificables y personas reales.
2. **Pensado para el dueño que está lejos**: todo debe entenderse y poder accionarse desde el celular, sin estar en El Salvador.
3. **Datos con fuente**: ninguna promesa sin un número real detrás.
4. **Un camino claro al contacto**: análisis gratis o WhatsApp siempre a mano.
5. **Igual en español e inglés**: ningún cambio queda solo en un idioma.
