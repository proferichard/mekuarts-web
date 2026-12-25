// AGENDA MINI de Meku (14,5 x 11 cm). Uso: node mini.js agendas/<slug>.js   (guía: ../MINI.md)
// UNA hoja carta HORIZONTAL (3300x2550 px, 300 ppi): contraportada a la IZQUIERDA + portada a la DERECHA.
// Medidas tomadas del .ai original de Meku. Son FIJAS: solo cambian el arte y los textos.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const mm = (v) => v * 300 / 25.4;
const HOJA = { w: 3300, h: 2550 };
const Y = { arte: [mm(23.0), mm(192.8)], corte: [mm(34.74), mm(181.16)] };
const TAPAS = {
  contra:  { arte: [mm(1.7), mm(139.7)],   corte: [mm(15.02), mm(126.43)] },
  portada: { arte: [mm(139.7), mm(277.6)], corte: [mm(152.97), mm(264.38)] },
};
const ANILLOS = mm(12);                       // franja libre del lado del anillado
const o = require(path.resolve(process.argv[2]));
if (!/^mini /.test(o.nombre)) throw new Error('nombre debe empezar por "mini ", ej. "mini valentina"');
const out = path.join(__dirname, '..', o.nombre); fs.mkdirSync(path.join(out, 'previas'), { recursive: true });
const A = (f) => 'file://' + path.join(__dirname, 'assets', f);
const buscar = (b) => ['.png', '.jpg', '.jpeg', '.webp'].map(e => path.join(o.arte, b + e)).filter(f => fs.existsSync(f)).map(f => 'file://' + f)[0];
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const completa = buscar('completa'), portada = buscar('portada'), contra = buscar('contraportada');
if (!completa && !portada) throw new Error('Falta portada.png (o completa.png) en ' + o.arte);

const imagen = (href, x0, x1) => `<svg x="${x0}" y="${Y.arte[0]}" width="${x1 - x0}" height="${Y.arte[1] - Y.arte[0]}"><image href="${href}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"/></svg>`;
const centro = (t) => (t.corte[0] + t.corte[1]) / 2;
// Textos: y = % del alto de la tapa (0 arriba, 100 abajo). Si no cabe entre los anillos y el borde, se achica solo.
const texto = (t, tapa) => {
  if (!t || !t.texto) return '';
  const tam = t.tam || 150, alto = Y.corte[1] - Y.corte[0], max = tapa.corte[1] - tapa.corte[0] - 2 * ANILLOS;
  return String(t.texto).split('\n').map((l, i) => {
    const b = `x="${centro(tapa)}" y="${Y.corte[0] + alto * t.y / 100 + i * tam * 1.05}" font-family="${t.fuente || 'Figtree'}" font-weight="${t.peso || 700}" font-size="${tam}" text-anchor="middle"`;
    return `<g class="t" data-max="${max}">` + (t.contorno ? `<text ${b} fill="none" stroke="${t.contorno}" stroke-width="${tam / 7}" stroke-linejoin="round">${esc(l)}</text>` : '') +
      `<text ${b} fill="${t.color || '#3D2A4A'}">${esc(l)}</text></g>`;
  }).join('');
};
const lista = (v) => [].concat(v || []);
// 4 marcas L por tapa: 0,5 pt, brazos de 1,41 mm hacia adentro; halo del color opuesto para que se vean sobre arte cargado
const marcas = ({ corte: [x0, x1] }) => {
  const c = o.colorMarca || '#000', halo = c.toUpperCase().startsWith('#FFF') ? '#000' : '#fff', a = mm(1.41), [y0, y1] = Y.corte;
  return [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].map(([x, y, sx, sy]) => {
    const d = `d="M${x + sx * a},${y} H${x} V${y + sy * a}" fill="none"`;
    return `<path ${d} stroke="${halo}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path ${d} stroke="${c}" stroke-width="2.1"/>`;
  }).join('');
};
const cx = centro(TAPAS.contra), q = mm(12), lw = mm(14.5);
const sello = `<rect x="${cx - q / 2 - 7}" y="${mm(143) - 7}" width="${q + 14}" height="${q + 14}" rx="8" fill="#fff"/>` +
  `<image href="${A('qr-instagram.png')}" x="${cx - q / 2}" y="${mm(143)}" width="${q}" height="${q}" style="image-rendering:pixelated"/>` +
  `<image href="${A(o.logoBlanco ? 'logo-stacked-blanco.png' : 'logo-stacked.png')}" x="${cx - lw / 2}" y="${mm(158)}" width="${lw}" height="${lw * 386 / 600}"/>`;
const C = TAPAS.contra, P = TAPAS.portada;
const svg = `<rect width="3300" height="2550" fill="#fff"/><rect x="${C.arte[0]}" y="${Y.arte[0]}" width="${P.arte[1] - C.arte[0]}" height="${Y.arte[1] - Y.arte[0]}" fill="${o.color || '#FBF6EE'}"/>` +
  (completa ? imagen(completa, C.arte[0], P.arte[1]) : (contra ? imagen(contra, ...C.arte) : '') + imagen(portada, ...P.arte)) +
  lista(o.textosContra).map(t => texto(t, C)).join('') + (o.sinSello ? '' : sello) + lista(o.textosPortada).map(t => texto(t, P)).join('') + marcas(C) + marcas(P);

(async () => {
  const b = await chromium.launch(), page = await b.newPage({ viewport: { width: HOJA.w, height: HOJA.h } });
  const foto = async (html, png) => {
    const f = path.join(out, '.tmp.html'); fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="file://${__dirname}/fonts/fonts.css"><style>body{margin:0}svg{display:block}</style>${html}`);
    await page.goto('file://' + f); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    const achicados = await page.evaluate(() => [...document.querySelectorAll('.t')].map(g => {
      const w = g.getBBox().width, m = +g.dataset.max; if (w <= m) return null;
      g.querySelectorAll('text').forEach(t => t.setAttribute('font-size', t.getAttribute('font-size') * m / w)); return g.lastChild.textContent;
    }).filter(Boolean));
    if (achicados.length) console.log('aviso: texto achicado para que quepa:', achicados.join(' | '));
    await page.screenshot({ path: png }); fs.unlinkSync(f);
  };
  const py = (...a) => execFileSync('python3', [path.join(__dirname, 'mini.py'), ...a], { stdio: 'inherit' });
  const png = path.join(out, '.hoja.png');
  await foto(`<svg xmlns="http://www.w3.org/2000/svg" width="3300" height="2550">${svg}</svg>`, png);
  py('hoja', out, o.nombre);
  // Mockup: alambre doble PLATEADO, 2 grupos de 3 anillos, sin elástico (foto real de Meku). No altera el arte.
  await page.setViewportSize({ width: 2400, height: 1792 });
  const w = 960, h = w * 145 / 110;
  const aros = (izq) => [14, 22, 30, 65, 74, 84].map(p => { const y = h * p / 100, x = izq ? -48 : w - 66;
    return `<i style="left:${izq ? 50 : w - 74}px;top:${y - 12}px;width:24px;height:24px;border-radius:50%;background:#2a2320"></i>` +
      [-9, 5].map(d => `<i style="left:${x}px;top:${y + d}px;width:114px;height:9px;border-radius:5px;background:linear-gradient(#fafafa,#c4c4c4 55%,#7d7d7d);box-shadow:0 4px 5px #0006"></i>`).join(''); }).join('');
  const tapa = (n, x, r, izq) => `<div style="position:absolute;left:${x}px;top:${(1792 - h) / 2}px;width:${w}px;height:${h}px;transform:rotate(${r}deg)"><img src="file://${out}/previas/${n}.jpg" style="width:100%;height:100%;border-radius:8px;box-shadow:0 5px 0 #e9e5dd,0 9px 0 #cfc9be,0 32px 48px #0008"><b style="position:absolute;inset:0;border-radius:8px;background:linear-gradient(125deg,#fff4,#fff0 35%,#fff0 75%,#fff2)"></b>${aros(izq)}</div>`;
  await foto(`<style>i{position:absolute}</style><div style="position:relative;width:2400px;height:1792px;overflow:hidden;background:url(${A('mesa-madera.jpg')}) center/cover">${tapa('portada', 170, -2, true)}${tapa('contraportada', 2400 - 170 - w, 1.5, false)}</div>`, path.join(out, '.mockup.png'));
  await b.close(); py('mockup', out, o.nombre);
})().catch(e => { console.error(e); process.exit(1); });
