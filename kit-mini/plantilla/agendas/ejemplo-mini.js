// Copia este archivo como agendas/mini-<slug>.js. Uso: node mini.js agendas/mini-<slug>.js
module.exports = {
  nombre: 'mini valentina',                       // minúsculas, sin acentos, empieza por "mini "
  arte: '/RUTA/ABSOLUTA/kit-agendas-meku/trabajos/mini-valentina/arte',
  color: '#FBF6EE',                               // fondo si falta contraportada.png
  // y = % del alto de la tapa (0 arriba, 100 abajo); tam en px (300 ppi). Opcionales: cargo, nombre, frase.
  textosPortada: [
    { texto: 'Maestra', fuente: 'Bricolage Grotesque', tam: 70, color: '#3D2A4A', y: 10 },
    { texto: 'Valentina', fuente: 'Great Vibes', tam: 230, color: '#ED008C', contorno: '#fff', y: 23 },
  ],
  textosContra: [{ texto: 'De: Sofía', fuente: 'Great Vibes', tam: 130, color: '#ED008C', contorno: '#fff', y: 45 }],
  logoBlanco: false,                              // true si el fondo de abajo es oscuro
  colorMarca: '#000',                             // '#fff' si el arte es muy oscuro
};
