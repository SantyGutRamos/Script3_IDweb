import { usuarios } from './datos.js';
import { filtrarMayores } from './filtros.js';

console.log("\n--- Ejercicio 16 (Módulos) ---");
console.log("Usuarios originales:", usuarios);

const usuariosMayores = filtrarMayores(usuarios);

console.log("Usuarios mayores de edad (>= 18):", usuariosMayores);