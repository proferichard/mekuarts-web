# Agenda Mini de Meku (14,5 x 11 cm)

Úsala cuando pidan una "mini", "agenda mini" o "libreta pequeña". El flujo es el mismo de la agenda grande
(idea, previa, aprobación, zip), con otro formato. Si no dicen el tamaño, pregunta: ¿grande o mini?

## Qué se entrega
UNA sola hoja con portada y contraportada. La mini NO lleva bolsillos ni separadores.
No uses render.js, previas.py, mockup-plano.js ni empaquetar.py: son de la grande. Las hojas internas de la mini
no están definidas todavía: no metas el PDF de la grande; si las piden, consulta a Richard.

## Medidas fijas (nunca cambian; el diseño y el estilo son libres en cada mini)
- Terminada: 14,5 cm de alto x 11 de ancho.
- Hoja carta HORIZONTAL, 279,4 x 215,9 mm = 3300x2550 px, 300 ppi, sRGB. Contraportada a la IZQUIERDA, portada a la DERECHA.
- Arte: x 1,7 a 277,6 mm; y 23,0 a 192,8 mm. Las dos tapas se tocan en x 139,7. El fondo llega hasta ese borde.
- Marcas guía: 4 L negras por tapa (0,5 pt, brazos de 1,41 mm hacia adentro).
  Contraportada x 15,02 a 126,43 mm; portada x 152,97 a 264,38 mm; las dos y 34,74 a 181,16 mm.
- Lo que queda fuera de las marcas (unos 13 mm a los lados y 12 arriba y abajo) es sobrante: solo fondo.

## Anillos
Alambre doble metálico PLATEADO en el borde izquierdo de la portada: 2 grupos de 3 anillos con hueco grande al medio.
Sin elástico. Tapa dura brillante. Deja 12 mm sin texto ni caras de ese lado: a la IZQUIERDA en la portada y a la
DERECHA en la contraportada. mini.js ya dibuja el mockup así.

## Contenido
- Portada: ilustración principal y, si los piden, cargo (ej. Maestra), nombre en letra cursiva con contorno y frase.
- Contraportada: el mismo estilo, más despejada; "De: ..." opcional; QR y logo de Meku centrados abajo (los pone mini.js).
  Deja tranquila la zona central inferior, entre el 72 y el 92 % del alto.

## Arte con IA
- Dos imágenes VERTICALES 4:5: `portada.png` y `contraportada.png` (la segunda, con la primera como referencia para que
  combinen). También sirve una sola HORIZONTAL 16:10, `completa.png`, con la contraportada en la mitad izquierda.
- Tamaño ideal 1630x2005 px o más por tapa. Fondo hasta los bordes, sin marcos.
- Portada: nada importante en el 20 % izquierdo ni en el 14 % de los otros tres lados. Contraportada: el 20 % es el derecho.
- Sin letras, logos ni marcas de agua dentro de la imagen: los textos los pone mini.js con fuente real.
- Lo demás igual que en la grande (nombres exactos, "Agenda" y nunca "mi agenda", presupuesto, no inventar).

## Producción (en plantilla/)
1. Guarda el arte en `trabajos/mini-<slug>/arte/`.
2. Copia `agendas/ejemplo-mini.js` a `agendas/mini-<slug>.js` y ajusta nombre, ruta, textos y colores.
   Si un texto no cabe entre los anillos y el borde, se achica solo y avisa.
3. `node mini.js agendas/mini-<slug>.js` deja en `../mini <slug>/`: la hoja de impresión, `previas/` y el mockup.
4. Envía `previas/portada-y-contraportada.jpg` para aprobar (y el mockup si ayuda).
5. Aprobada: `python3 mini.py zip "mini <slug>"` crea `mini <slug> - imprimir.zip`. Se envía ese zip.

## Revisa antes de enviar
Portada a la derecha; se ven las 8 marcas L; nada importante fuera de ellas ni bajo los anillos; nombre exacto y legible;
el QR y el logo no tapan nada; la hoja mide 3300x2550 a 300 ppi.
