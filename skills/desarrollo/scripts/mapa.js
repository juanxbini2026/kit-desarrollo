#!/usr/bin/env node
// Genera el mapa del desarrollo (mapa.html) y el índice de su README.
// Uso: node mapa.js <repo del código>/docs/desarrollo
const base = require('./base');
base.configurarDesde(process.argv[2] || '.');
require(base.script('mapa-producto.js'));
