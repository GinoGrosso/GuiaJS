// 1. SELECTORES Y EVENTOS
// Selectores
// Por ID
const boton = document.getElementById('miBoton');

// Por clase (devuelve una NodeList)
const elementos = document.querySelectorAll('.miClase');

// Por selector CSS (uno solo)
const parrafo = document.querySelector('p');

//🔹 Eventos
const boton = document.getElementById('miBoton');

boton.addEventListener('click', () => {
    console.log('¡Hiciste clic en el botón!');
});

//2. MANIPULACIÓN DEL DOM
//🔹 Cambiar texto o HTML
const titulo = document.getElementById('titulo');
titulo.textContent = 'Nuevo título';
titulo.innerHTML = '<strong>¡Hola!</strong>';

//🔹 Crear y agregar elementos
const lista = document.getElementById('lista');
const nuevoItem = document.createElement('li');
nuevoItem.textContent = 'Elemento nuevo';
lista.appendChild(nuevoItem);

//🔹 Modificar clases o estilos
titulo.classList.add('resaltado');
titulo.style.color = 'red';

//🌐 3. FETCH PARA CONSUMIR APIs
//🔹 Ejemplo básico con JSONPlaceholder
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => {
        console.log('Datos:', data);
        document.getElementById('resultado').textContent = data.title;
    })
    .catch(error => {
        console.error('Error en fetch:', error);
    });

//💾 4. USO DE localStorage
//🔹 Guardar y obtener strings
localStorage.setItem('nombre', 'Ana');
const nombre = localStorage.getItem('nombre');
console.log(nombre); // "Ana"

//🔹 Guardar y obtener objetos
const usuario = { nombre: 'Pedro', edad: 30 };
localStorage.setItem('usuario', JSON.stringify(usuario));

const recuperado = JSON.parse(localStorage.getItem('usuario'));
console.log(recuperado.nombre); // Pedro

//🧱 5. CLASES EN JAVASCRIPT

//Las clases te permiten crear estructuras de objetos reutilizables, como si fueran moldes.

//🔹 Ejemplo de clase simple
class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar() {
        console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años`);
    }
}

const juan = new Persona('Juan', 25);
juan.saludar(); // Hola, soy Juan y tengo 25 años