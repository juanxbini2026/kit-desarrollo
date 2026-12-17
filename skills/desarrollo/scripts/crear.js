#!/usr/bin/env node
// Crea la documentación de desarrollo de un producto en <repo del código>/docs/desarrollo/:
// README con sus datos, bitácora, una carpeta por módulo y un archivo por unidad, todo en "falta".
// No pisa archivos que ya existen ni inicializa git (vive dentro del repo del código).
// Se puede correr de nuevo para sumar unidades nuevas de la estructura.
// Uso: node crear.js <repo del código> "<Nombre del producto>" [nuevo|adoptar] [completo|rapido] [<carpeta del producto>]
const fs = require('fs');
const path = require('path');
const base = require('./base');

const [, , repo, nombre, modo = 'nuevo', profundidad = 'completo', producto = ''] = process.argv;
if (!repo || !nombre || !['nuevo', 'adoptar'].includes(modo) || !['completo', 'rapido'].includes(profundidad)) {
  console.error('Uso: node crear.js <repo del código> "<Nombre>" [nuevo|adoptar] [completo|rapido] [<carpeta del producto>]');
  process.exit(1);
}
if (modo === 'adoptar') process.env.KIT_MODO = 'adoptar';
if (profundidad === 'rapido') process.env.KIT_PROFUNDIDAD = 'rapido';
const { estructura, kit, conceptos, escribirFrontmatter, link } = base.lib();

const d = new Date();
const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dir = path.join(repo, kit.carpetaRaiz, kit.subcarpeta);
const creados = [];
const escribir = (ruta, contenido) => {
  if (fs.existsSync(ruta)) return;
  fs.mkdirSync(path.dirname(ruta), { recursive: true });
  fs.writeFileSync(ruta, contenido);
  creados.push(path.relative(repo, ruta));
};

const primero = estructura.modulos[0];
const meta = {
  producto: nombre, una_linea: '', modo, profundidad, producto_origen: producto,
  cursado_hasta: estructura.modulos[estructura.modulos.length - 1].id,
  modulo_actual: primero.id, actualizado: hoy, artifact_slug: '', artifact_url: '',
};
escribir(path.join(dir, 'README.md'), `${escribirFrontmatter(meta)}
# Desarrollo · ${nombre}

Documentación de desarrollo con la skill \`/desarrollo\` (kit-desarrollo): un archivo por unidad, con su desarrollo, la decisión y la evidencia. El mapa (\`mapa.html\`) se genera desde estos archivos.

<!-- indice:inicio -->
<!-- indice:fin -->
`);
escribir(path.join(dir, 'bitacora.md'), `# Bitácora · Desarrollo de ${nombre}

## Dónde estamos
_Actualizado: ${hoy}_
- **Módulo actual:** ${primero.nombre}
- **Próximo paso:** ${modo === 'adoptar' ? 'el relevamiento del proyecto (DR)' : kit.primerPaso}
- **Trabas:** —

## Historial
- **${hoy}:** se abre el desarrollo con \`/desarrollo\` (modo ${modo}, ${profundidad}).
`);
escribir(path.join(dir, 'aprendizaje.md'), `# Aprendizaje · ${nombre}

Los conceptos nuevos que aparecieron construyendo, dónde aparecieron y su ficha de teoría.

| Fecha | Concepto | Dónde apareció | Ficha |
|---|---|---|---|
`);

for (const c of conceptos) {
  const m = c.modulo;
  const vieneDe = c.vieneDe.map((v) => link(m, v)).join(' · ') || '— (es el comienzo)';
  const alimenta = c.alimenta.map((v) => link(m, v)).join(' · ') || '— (es el final)';
  escribir(path.join(dir, m.carpeta, c.archivo), `${escribirFrontmatter({ concepto: c.id, modulo: m.id.toUpperCase(), estado: 'falta', resumen: '', actualizado: hoy })}
# ${c.nombre}

> **Qué es:** ${c.def}
> **Módulo:** ${m.nombre} · ${m.pregunta}
> **Viene de:** ${vieneDe}
> **Alimenta:** ${alimenta}${c.teoria && c.teoria.length ? `\n> **Para aprender:** ${c.teoria.map((t) => `\`${t}\``).join(' · ')}` : ''}

## Desarrollo

## Decisión

## Evidencia

## Preguntas abiertas
`);
}
fs.mkdirSync(path.join(dir, 'D3-Arquitectura', 'adr'), { recursive: true });
fs.mkdirSync(path.join(repo, 'docs', 'portfolio', 'assets'), { recursive: true });

console.log(creados.length ? `Creados ${creados.length} archivos en ${path.relative(repo, dir) || dir} (modo ${modo}, ${profundidad}).` : 'Ya existía todo: no se creó nada.');
