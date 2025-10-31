
import * as Operaciones from './operaciones.js';

console.log("--- Ejercicio 15 (Importar todo) ---");
console.log('Suma (5, 3):', Operaciones.sumar(5, 3));
console.log('Resta (10, 2):', Operaciones.restar(10, 2));
console.log('Multiplicación (4, 6):', Operaciones.multiplicar(4, 6));

import { sumar } from './operaciones.js';

console.log("\n--- Ejercicio 15 (Importar solo 'sumar') ---");
console.log('Suma (10, 20):', sumar(10, 20));