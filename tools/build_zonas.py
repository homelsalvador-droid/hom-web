"""Genera páginas por zona (san-benito/, antiguo-cuscatlan/) reutilizando estilos, casos, preguntas,
formulario y scripts de index.html. Para agregar una zona: añade un dict a ZONAS y corre
python3 tools/build_zonas.py. Solo pon datos reales: edificios que ya gestionamos y fotos propias."""
import re, pathlib, json
R = pathlib.Path(__file__).resolve().parent.parent
src = (R/"index.html").read_text(encoding="utf-8")
def cut(a, b, s=src):
    i = s.index(a); j = s.index(b, i); return s[i:j]

ZONAS = [
 {"slug": "san-benito", "nombre": "San Benito", "lugar": "Colonia San Benito, San Salvador",
  "titulo": "Administración de Airbnb en San Benito | hōm",
  "desc": "Administramos tu apartamento en Airbnb en la Colonia San Benito: anuncio, precios, huéspedes, limpieza y mantenimiento. Ya operamos en Art Haus. Análisis gratis.",
  "intro": "Ya gestionamos apartamentos en Art Haus, a pocas cuadras de la Zona Rosa y de los hoteles y oficinas de San Benito. Nos encargamos de todo: anuncio, precios, huéspedes, limpieza y mantenimiento, y Airbnb te paga directo a tu cuenta.",
  "porque": [("Demanda de negocios y turismo", "San Benito concentra hoteles, restaurantes, embajadas y oficinas. Eso trae huéspedes entre semana y fines de semana."),
             ("Ya tenemos equipo en la zona", "Operamos Art Haus y gestionamos edificios en la Escalón, a minutos. Limpieza y mantenimiento llegan rápido."),
             ("Precios que se ajustan cada día", "Subimos la tarifa en fechas de eventos y temporada alta, y la ajustamos cuando la demanda baja, para que no pierdas noches.")],
  "fotos": [("g-arthaus.jpg", "Sala decorada de apartamento gestionado por hōm en Art Haus, San Benito")],
  "sitios": [["Art Haus", "San Benito", 13.6985, -89.2395]], "zoom": 15},
 {"slug": "antiguo-cuscatlan", "nombre": "Antiguo Cuscatlán", "lugar": "Antiguo Cuscatlán, La Libertad",
  "titulo": "Administración de Airbnb en Antiguo Cuscatlán | hōm",
  "desc": "Administramos tu apartamento en Airbnb en Antiguo Cuscatlán y Lomas de San Francisco: anuncio, precios, huéspedes, limpieza y mantenimiento. Ya operamos en Avitat y Lomas 500. Análisis gratis.",
  "intro": "Ya gestionamos apartamentos en Avitat y en Lomas 500 (Lomas de San Francisco). Nos encargamos de todo: anuncio, precios, huéspedes, limpieza y mantenimiento, y Airbnb te paga directo a tu cuenta.",
  "porque": [("Torres nuevas con amenidades", "Piscinas, gimnasios y vistas al volcán hacen que los huéspedes paguen más por noche, si el anuncio las muestra bien."),
             ("Ya tenemos equipo en la zona", "Operamos en Avitat y Lomas 500, y en la Escalón y San Benito, a pocos minutos. Limpieza y mantenimiento llegan rápido."),
             ("Precios que se ajustan cada día", "Subimos la tarifa en fechas de eventos y temporada alta, y la ajustamos cuando la demanda baja, para que no pierdas noches.")],
  "fotos": [("g-avitat-one.jpg", "Sala con vista al volcán en apartamento gestionado por hōm en Avitat, Antiguo Cuscatlán"),
            ("g-lomas.jpg", "Apartamento gestionado por hōm en Lomas 500, Lomas de San Francisco")],
  "sitios": [["Avitat Joy", "Antiguo Cuscatlán", 13.6765, -89.2478], ["Lomas 500", "Lomas de San Francisco", 13.6872, -89.2560]], "zoom": 14},
]

style = cut("<style>", "</style>").replace("url(img/", "url(../img/") + """
.zhero{padding:80px 96px 20px;max-width:1100px}
.zhero h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.05;margin:10px 0 18px}
.zhero p{font-size:1.15rem;max-width:640px}
.zhero .ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
.zwhy{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}
.zwhy div{background:#fff;border:1px solid var(--line,#e4ddd0);border-radius:14px;padding:22px}
.zwhy b{display:block;font-size:1.15rem;margin-bottom:6px}
.zfotos{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:28px}
.zfotos img{width:100%;max-height:460px;aspect-ratio:3/2;object-fit:cover;border-radius:14px;display:block}
@media(max-width:1100px){.zhero{padding-left:32px;padding-right:32px}}
@media(max-width:760px){.zhero{padding:48px 16px 0}.zhero h1{font-size:34px}.zwhy{grid-template-columns:1fr}}
</style>"""
proof = cut('<div class="proof" id="proof">', '<section id="como"').replace('<div class="proof" id="proof">', '<div class="proof in">')
cases = cut('<div class="cgrid">', '<figure class="testi">').replace("url(img/", "url(../img/")
faq = src[src.index('<section style="padding-top:0" id="preguntas">'):src.index("</section>", src.index('id="preguntas"'))] + "</section>"
okdlg = cut('<dialog class="okpop" id="ok-dialog">', "</dialog>") + "</dialog>"
footer = cut("<footer>", "</footer>").replace('src="img/', 'src="../img/') + "</footer>"
mainjs = cut("<script>\n/* === EDITA AQUÍ", "/* animación: contadores")
mainjs = mainjs.replace('document.getElementById("open-ref").addEventListener("click",()=>refDlg.showModal());\nrefDlg.addEventListener("click",e=>{if(e.target===refDlg)refDlg.close()});\n', "")
mainjs = mainjs.replace('const refDlg=document.getElementById("ref-dialog"),', 'const refDlg={open:false},')
mainjs += 'document.getElementById("yr").textContent=new Date().getFullYear();\n</script>'
mapjs = cut("function initMap(){", "</script>").replace('"vendor/leaflet/leaflet.js"', '"../vendor/leaflet/leaflet.js"')
mapjs = re.sub(r'\s*// Etiquetas por zona\n.*?\n', "\n", mapjs)
gtag = cut('<script async src="https://www.googletagmanager.com', '<script type="application/ld+json">')

for z in ZONAS:
    URL = f"https://homlatam.com/{z['slug']}/"; n = z["nombre"]
    msg = f"Hola, tengo una propiedad en {n} y quiero mi análisis gratis."
    final = cut('<div class="final" id="contacto">', "<footer>").replace('data-form="Propietario interesado"', f'data-form="Propietario interesado ({n})"').replace('placeholder="Colonia, ciudad o playa"', f'value="{z["lugar"]}"')
    ld = {"@context": "https://schema.org", "@graph": [
      {"@type": "Service", "name": f"Administración de Airbnb en {n}", "serviceType": "Administración de renta vacacional",
       "provider": {"@id": "https://homlatam.com/#negocio", "@type": "LocalBusiness", "name": "hōm Property Management", "url": "https://homlatam.com/", "telephone": "+50379281377"},
       "areaServed": {"@type": "Place", "name": z["lugar"]}, "url": URL},
      {"@type": "BreadcrumbList", "itemListElement": [
       {"@type": "ListItem", "position": 1, "name": "hōm", "item": "https://homlatam.com/"},
       {"@type": "ListItem", "position": 2, "name": n, "item": URL}]}]}
    porque = "\n".join(f"    <div><b>{t}</b>{d}</div>" for t, d in z["porque"])
    fotos = "\n".join(f'    <img src="../img/{f}" alt="{a}" width="1200" height="800" loading="lazy" decoding="async">' for f, a in z["fotos"])
    lis = "\n".join(f'      <li data-i="{i}"><b>{s[0]}</b><span>{s[1]}</span></li>' for i, s in enumerate(z["sitios"]))
    html = f"""<!doctype html>
<html lang="es-SV"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{z['titulo']}</title>
<meta name="description" content="{z['desc']}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#181413">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_SV">
<meta property="og:site_name" content="hōm Property Management">
<meta property="og:url" content="{URL}">
<meta property="og:title" content="Administración de Airbnb en {n} · hōm">
<meta property="og:description" content="{z['desc']}">
<meta property="og:image" content="https://homlatam.com/img/og-image.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../img/favicon.png">
{gtag}<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
{style}
<link rel="stylesheet" href="../vendor/leaflet/leaflet.css" media="print" onload="this.media='all'"></head><body>
<noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=4369760116620796&amp;ev=PageView&amp;noscript=1"></noscript>

<nav>
  <a href="/"><img src="../img/logo-claro-sm.png" alt="hōm property management" width="140" height="38"></a>
  <div class="links"><a href="/#como">Cómo funciona</a><a href="#zona">{n}</a><a href="#resultados">Resultados</a><a href="/#planes">Planes</a></div>
  <div class="nav-r"><a class="btn wa" data-msg="{msg}">Análisis gratis</a></div>
</nav>

<header class="zhero">
  <div class="eyebrow">{z['lugar']}</div>
  <h1>Administración de Airbnb en {n}<span class="dot">.</span></h1>
  <p>{z['intro']}</p>
  <div class="ctas"><a class="btn wa" data-msg="{msg}">Quiero mi análisis gratis →</a><a class="btn ghost" href="#resultados">Ver resultados</a></div>
</header>
{proof}
<section id="zona">
  <div class="head">
    <div class="eyebrow">Por qué {n}</div>
    <h2>Lo que hace rentable un Airbnb en {n}<span class="dot">.</span></h2>
  </div>
  <div class="zwhy">
{porque}
  </div>
  <div class="zfotos">
{fotos}
  </div>
</section>

<section class="cases" id="resultados">
  <div class="head">
    <div class="eyebrow">Resultados reales</div>
    <h2>Lo que logramos en propiedades que ya gestionamos<span class="dot">.</span></h2>
    <p>Estos casos son de la Colonia Escalón, a pocos minutos. Cada propiedad es distinta: en tu análisis gratis te damos números para la tuya.</p>
  </div>
  {cases}
</section>

<section style="padding-top:0" id="mapa">
  <div class="head">
    <div class="eyebrow">Dónde operamos</div>
    <h2>Ya tenemos equipo en {n}<span class="dot">.</span></h2>
  </div>
  <div class="map-wrap">
    <div id="map" role="img" aria-label="Mapa de edificios gestionados por hōm en {n}"></div>
    <ul class="map-list">
{lis}
    </ul>
  </div>
  <p class="map-note">Ubicaciones aproximadas. · <a href="/escalon/" style="text-decoration:underline">Datos de la Colonia Escalón →</a></p>
</section>

{okdlg}

{faq}

{final}
{footer}

<a class="wa-float wa" data-msg="Hola, tengo una propiedad en {n} y quiero información.">WhatsApp</a>

{mainjs}

<script>
const SITIOS={json.dumps(z['sitios'], ensure_ascii=False)};
{mapjs.replace('map.fitBounds(L.latLngBounds(SITIOS.map(x=>[x[2],x[3]])),{padding:[40,40]});', 'SITIOS.length>1?map.fitBounds(L.latLngBounds(SITIOS.map(x=>[x[2],x[3]])),{padding:[40,40]}):map.setView([SITIOS[0][2],SITIOS[0][3]],%d);' % z['zoom'])}</script>
</body></html>
"""
    out = R/z["slug"]/"index.html"; out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding="utf-8"); print("ok", z["slug"], len(html))
