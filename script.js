document.addEventListener('DOMContentLoaded', () => {

    console.log("--- Ejercicio 1: Seleccionar Elementos ---");
    const primerP = document.querySelector('#primer-parrafo');
    console.log('1.a) Por ID:', primerP);

    const todosLosP = document.querySelectorAll('p');
    console.log('1.b) Por Etiqueta (NodeList):', todosLosP);

    const porClase = document.querySelectorAll('.mi-clase');
    console.log('1.c) Por Clase (NodeList):', porClase);

    console.log("Mostrando los elementos de 'mi-clase':");
    porClase.forEach((elemento, index) => {
        console.log(`  Elemento ${index}:`, elemento.textContent);
    });

    //ejercicio 2
    console.log("\n--- Ejercicio 2: Modificar H1 ---");
    const h1 = document.querySelector('h1');
    if (h1) {
        h1.textContent = 'DOM modificado con JavaScript';
        h1.style.color = '#007BFF';
        h1.style.fontSize = '2.5rem';
        console.log('2) H1 modificado correctamente.');
    }
//Ejercicio 3
    console.log("\n--- Ejercicio 3: Crear Lista Dinámica ---");
    const listaContainer = document.querySelector('#lista-container');
    const ul = document.createElement('ul');

    const li1 = document.createElement('li');
    li1.textContent = 'Elemento 1';
    const li2 = document.createElement('li');
    li2.textContent = 'Elemento 2';
    const li3 = document.createElement('li');
    li3.textContent = 'Elemento 3';

    ul.append(li1, li2, li3); 
    listaContainer.appendChild(ul);
    console.log('3.a) Lista con 3 elementos creada.');

    const li4 = document.createElement('li');
    li4.textContent = 'Elemento 4 (Añadido)';
    ul.appendChild(li4);
    console.log('3.b) Cuarto elemento añadido.');

    ul.removeChild(li2);
    console.log('3.c) Segundo elemento (Elemento 2) eliminado.');
//Ejercicio 4

    console.log("\n--- Ejercicio 4: Navegar por el DOM ---");
    const contenedor = document.querySelector('#contenedor-hijo');
    if (contenedor) {
        console.log('4.a) Elemento Padre:', contenedor.parentElement);
        console.log('4.b) Primer Elemento Hijo:', contenedor.firstElementChild); 
        console.log('4.c) Último Elemento Hijo:', contenedor.lastElementChild);
        console.log('4.d) Lista de Nodos Hijos (childNodes):', contenedor.childNodes);
    }

   //Ejercicio 5

    console.log("\n--- Ejercicio 5: Event Listener ---");
    const btnColor = document.querySelector('#btn-color');

    function cambiarFondoAleatorio() {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
        document.body.style.backgroundColor = randomColor;
        console.log('5) Color de fondo cambiado a:', randomColor);
    }

    btnColor.addEventListener('click', cambiarFondoAleatorio);
    console.log('5) Event listener asignado al botón.');

   //Ejercicio 6
    console.log("\n--- Ejercicio 6: Lista de Tareas ---");
    const formTarea = document.querySelector('#form-tarea');
    const inputTarea = document.querySelector('#input-tarea');
    const listaTareas = document.querySelector('#lista-tareas');

    formTarea.addEventListener('submit', (e) => {
        e.preventDefault();
        const textoTarea = inputTarea.value.trim();

        if (textoTarea !== '') {
            const li = document.createElement('li');
            li.textContent = textoTarea + ' '; 

            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = 'Eliminar';
            
            btnEliminar.addEventListener('click', () => {
                li.remove();
            });

            li.appendChild(btnEliminar);
            listaTareas.appendChild(li);
            inputTarea.value = '';
        }
    });
//Ejercicio 7

    console.log("\n--- Ejercicio 7: Delegación de Eventos ---");
    const formDelegada = document.querySelector('#form-delegada');
    const inputDelegado = document.querySelector('#input-delegado');
    const listaDelegada = document.querySelector('#lista-delegada');

    formDelegada.addEventListener('submit', (e) => {
        e.preventDefault();
        const textoTarea = inputDelegado.value.trim();

        if (textoTarea !== '') {
            const li = document.createElement('li');
            li.textContent = textoTarea + ' ';

            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = 'Eliminar';
            btnEliminar.classList.add('btn-eliminar-delegado'); 

            li.appendChild(btnEliminar);
            listaDelegada.appendChild(li);
            inputDelegado.value = '';
        }
    });

    listaDelegada.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-eliminar-delegado')) {
            e.target.parentElement.remove();
            console.log('7) Elemento eliminado con delegación.');
        }
    });

    //Ejercicio 8

    console.log("\n--- Ejercicio 8: Ordenar Tabla ---");
    const btnOrdenar = document.querySelector('#btn-ordenar');
    const tbodyDatos = document.querySelector('#tbody-datos');
    let ordenAscendente = true;

    btnOrdenar.addEventListener('click', () => {
        const filas = Array.from(tbodyDatos.querySelectorAll('tr'));
        
        filas.sort((a, b) => {
            const edadA = parseInt(a.cells[1].textContent);
            const edadB = parseInt(b.cells[1].textContent);

            if (ordenAscendente) {
                return edadA - edadB;
            } else {
                return edadB - edadA;
            }
        });

        tbodyDatos.innerHTML = '';
        filas.forEach(fila => tbodyDatos.appendChild(fila));

        ordenAscendente = !ordenAscendente;
        console.log('8) Tabla ordenada.');
    });

    //Ejercicio 9
    console.log("\n--- Ejercicio 9: Cajas Activas ---");
    const cajas = document.querySelectorAll('.caja');

    cajas.forEach(caja => {
        caja.addEventListener('click', () => {
            cajas.forEach(c => c.classList.remove('activa'));
            caja.classList.add('activa');
            console.log('9) Caja activada.');
        });
    });
//ejerciio 10
    console.log("\n--- Ejercicio 10: Fetch API ---");
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la red: ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            console.log('10) Nombres de usuarios de la API:');
            data.forEach(user => {
                console.log(user.name);
            });
        })
        .catch(error => {
            console.error('Error en el fetch:', error);
        });

});