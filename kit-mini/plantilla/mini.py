"""Agenda mini: lo llama mini.js. A mano solo se usa:  python3 mini.py zip "mini <nombre>"   (cuando Vane apruebe)"""
import sys, os, zipfile
from PIL import Image
K = os.path.dirname(os.path.abspath(__file__)); cmd = sys.argv[1]
if cmd == 'zip': n = sys.argv[2]; d = os.path.join(os.path.dirname(K), n)
else: d, n = sys.argv[2], sys.argv[3]
jpg = os.path.join(d, f'{n} - portada y contraportada.jpg'); prev = os.path.join(d, 'previas')
mm = lambda v: round(v * 300 / 25.4)
if cmd == 'hoja':
    im = Image.open(os.path.join(d, '.hoja.png')).convert('RGB')
    icc = open(os.path.join(K, 'srgb.icc'), 'rb').read()
    im.save(jpg, 'JPEG', quality=99, subsampling=0, dpi=(300, 300), icc_profile=icc)
    os.remove(os.path.join(d, '.hoja.png')); t = {}
    for k, x0, x1 in (('portada', 152.97, 264.38), ('contraportada', 15.02, 126.43)):
        # 1,7 mm hacia adentro para que las marcas L no salgan en la previa
        c = im.crop((mm(x0 + 1.7), mm(34.74 + 1.7), mm(x1 - 1.7), mm(181.16 - 1.7)))
        t[k] = c.resize((1100, 1450), Image.LANCZOS); t[k].save(os.path.join(prev, k + '.jpg'), quality=90)
    j = Image.new('RGB', (2360, 1530), '#FBF6EE'); j.paste(t['portada'], (40, 40)); j.paste(t['contraportada'], (1220, 40))
    j.save(os.path.join(prev, 'portada-y-contraportada.jpg'), quality=90)
elif cmd == 'mockup':
    p = os.path.join(d, '.mockup.png'); Image.open(p).convert('RGB').save(os.path.join(d, f'mockup {n}.jpg'), quality=92); os.remove(p); print('ok', d)
elif cmd == 'zip':
    im = Image.open(jpg)
    assert im.size == (3300, 2550) and round(im.info['dpi'][0]) == 300 and im.info.get('icc_profile'), 'la hoja no cumple 3300x2550 / 300 ppi / sRGB'
    open(os.path.join(d, 'LEEME.txt'), 'w', encoding='utf-8').write(f"""{n.upper()} - Agenda Mini Meku Arts (14,5 x 11 cm)

IMPRIMIR: {n} - portada y contraportada.jpg
Hoja carta HORIZONTAL, tamaño real 100 %, sin "ajustar a la página".
Izquierda = contraportada. Derecha = portada. Las 4 marcas L de cada tapa son la guía.
Anillado a la IZQUIERDA de la portada. La mini no lleva bolsillos ni separadores.

previas/ y mockup son solo para ver, no se imprimen.
""")
    z = os.path.join(os.path.dirname(d), f'{n} - imprimir.zip')
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f:
        for r, _, fs in os.walk(d):
            for x in sorted(fs):
                if not x.startswith('.'): p = os.path.join(r, x); f.write(p, os.path.join(n, os.path.relpath(p, d)))
        print(*f.namelist(), sep='\n')
    print('ok', z, f'{os.path.getsize(z) / 1e6:.1f} MB')
