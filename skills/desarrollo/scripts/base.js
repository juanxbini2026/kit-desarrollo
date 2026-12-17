// Herencia: /desarrollo usa la librería y el mapa de /producto (kit-producto) con su propia estructura.
// Busca kit-producto en KIT_PRODUCTO o en ~/.claude/skills/producto.
const fs = require('fs');
const path = require('path');
const os = require('os');

const producto = process.env.KIT_PRODUCTO || path.join(os.homedir(), '.claude', 'skills', 'producto');
if (!fs.existsSync(path.join(producto, 'scripts', 'lib.js'))) {
  console.error(`No encuentro kit-producto en ${producto}. Instalalo (github.com/juanxbini2026/kit-producto) o indicá su carpeta en KIT_PRODUCTO.`);
  process.exit(1);
}
process.env.KIT_ESTRUCTURA = path.join(__dirname, '..', 'references', 'estructura.json');

// El modo (nuevo o adoptar) y la profundidad (completo o rapido) viven en el frontmatter del README del desarrollo.
function configurarDesde(dir) {
  const readme = path.join(dir, 'README.md');
  if (!fs.existsSync(readme)) return;
  const texto = fs.readFileSync(readme, 'utf8');
  const campo = (k) => ((texto.match(new RegExp(`^${k}:\\s*(\\S+)`, 'm')) || [])[1] || '').replace(/"/g, '');
  if (campo('modo') === 'adoptar') process.env.KIT_MODO = 'adoptar';
  if (campo('profundidad') === 'rapido') process.env.KIT_PROFUNDIDAD = 'rapido';
}

module.exports = {
  configurarDesde,
  script: (nombre) => path.join(producto, 'scripts', nombre),
  lib: () => require(path.join(producto, 'scripts', 'lib.js')),
};
