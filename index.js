// ej.1. calcular area de un rectangulo de dos numeros

function calcularAreaRectangulo(base, altura) {
    return base * altura;
}

// ejemplo de uso
console.log(calcularAreaRectangulo(3, 10)); // 50


// ej.2. 2. Contar palabras en una cadena de texto

function contarPalabras(texto) {    
    return texto.split(' ').length;
}

// ejemplo de uso
console.log(contarPalabras("Hola mundo")); // 2

// ej.3. Contar vocales en una cadena de texto
function contarVocales(texto) {
    return texto.match(/[aeiou]/gi).length;
}
// ejemplo de uso
console.log(contarVocales("Hola mundo")); // 4


// ej.4.  Encontrar el palíndromo
function encontrarPalindromo(texto) {
    return texto === texto.split('').reverse().join('');
}
// ejemplo de uso
console.log(encontrarPalindromo("neuquen")); // true


// ej.5. Crear un programa para convertir la edad de un perro a años humanos
function convertirEdadPerro() {
    const edad = prompt("Ingrese la edad del perro");
    const edadCanina = edad * 7;
    console.log(`La edad de tu perro en años humanos es ${edadCanina}`);
}
// ejemplo de uso
convertirEdadPerro(); // Pide la edad al usuario


// ej.6. Convertir la primera letra de cada palabra en mayúscula    
function convertirPrimeraLetraMayuscula(texto) {
    return texto.split(' ').map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1)).join(' ');
}
// ejemplo de uso
console.log(convertirPrimeraLetraMayuscula("hola mundo")); // Hola Mundo   


// ej.7.  Generar los primeros N números de la sucesión de Fibonacci
function generarFibonacci(n) {
    const fibonacci = [0, 1];
    for (let i = 2; i < n; i++) {
        fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
    }
    return fibonacci;
}
// ejemplo de uso
console.log(generarFibonacci(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34] 


// ej.8. Lista de Productos - Métodos de Arrays

const productos = [
    { id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
    { id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
    { id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
    { id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
    { id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];

// 1. Usando forEach: Mostrar en consola cada producto con su nombre y precio
console.log('--- Ejercicio 1: forEach ---');
productos.forEach(producto => {
    console.log(`${producto.nombre}: $${producto.precio}`);
});

// 2. Usando map: Crear un array con solo los nombres de los productos
console.log('\n--- Ejercicio 2: map ---');
const nombresProductos = productos.map(producto => producto.nombre);
console.log(nombresProductos); // ['Laptop', 'Mouse', 'Teclado', 'Monitor', 'Libro']

// 3. Usando filter: Obtener productos electrónicos con stock mayor a 20
console.log('\n--- Ejercicio 3: filter ---');
const productosElectronicosStockAlto = productos.filter(producto => 
    producto.categoria === 'electrónica' && producto.stock > 20
);
console.log(productosElectronicosStockAlto);

// 4. Usando find: Encontrar el producto con id 3
console.log('\n--- Ejercicio 4: find ---');
const productoId3 = productos.find(producto => producto.id === 3);
console.log(productoId3); // { id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' }

// 5. Usando reduce: Calcular el valor total del inventario (precio * stock)
console.log('\n--- Ejercicio 5: reduce ---');
const valorTotalInventario = productos.reduce((total, producto) => {
    return total + (producto.precio * producto.stock);
}, 0);
console.log(`Valor total del inventario: $${valorTotalInventario}`);


// ej.9. Lista de Estudiantes - Métodos de Arrays

const estudiantes = [
    { id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
    { id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
    { id: 3, nombre: 'María', edad: 21, calificaciones: [9, 9, 8, 10] },
    { id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];

// Función auxiliar para calcular promedio
function calcularPromedio(calificaciones) {
    const suma = calificaciones.reduce((total, calif) => total + calif, 0);
    return suma / calificaciones.length;
}

// 1. Usando forEach: Mostrar nombre y edad de cada estudiante
console.log('\n\n=== EJERCICIO 9: ESTUDIANTES ===');
console.log('\n--- Ejercicio 1: forEach ---');
estudiantes.forEach(estudiante => {
    console.log(`${estudiante.nombre}: ${estudiante.edad} años`);
});

// 2. Usando map: Crear array de objetos con nombre y promedio de calificaciones
console.log('\n--- Ejercicio 2: map ---');
const estudiantesConPromedio = estudiantes.map(estudiante => ({
    nombre: estudiante.nombre,
    promedio: calcularPromedio(estudiante.calificaciones)
}));
console.log(estudiantesConPromedio);

// 3. Usando filter: Obtener estudiantes con promedio mayor a 7.5
console.log('\n--- Ejercicio 3: filter ---');
const estudiantesDestacados = estudiantes.filter(estudiante => {
    const promedio = calcularPromedio(estudiante.calificaciones);
    return promedio > 7.5;
});
console.log(estudiantesDestacados);

// 4. Usando find: Encontrar estudiante llamado 'María'
console.log('\n--- Ejercicio 4: find ---');
const estudianteMaria = estudiantes.find(estudiante => estudiante.nombre === 'María');
console.log(estudianteMaria);

// 5. Usando reduce: Calcular la edad promedio de los estudiantes
console.log('\n--- Ejercicio 5: reduce ---');
const edadPromedio = estudiantes.reduce((suma, estudiante) => {
    return suma + estudiante.edad;
}, 0) / estudiantes.length;
console.log(`Edad promedio de los estudiantes: ${edadPromedio.toFixed(2)} años`);


// ej.10. Lista de Películas - Métodos de Arrays

const peliculas = [
    { id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
    { id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
    { id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasía', rating: 8.8 },
    { id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
    { id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];

// 1. Usando forEach: Mostrar título y año de cada película
console.log('\n\n=== EJERCICIO 10: PELÍCULAS ===');
console.log('\n--- Ejercicio 1: forEach ---');
peliculas.forEach(pelicula => {
    console.log(`${pelicula.titulo} (${pelicula.año})`);
});

// 2. Usando map: Crear array de títulos en mayúsculas
console.log('\n--- Ejercicio 2: map ---');
const titulosMayusculas = peliculas.map(pelicula => pelicula.titulo.toUpperCase());
console.log(titulosMayusculas);

// 3. Usando filter: Obtener películas de drama con rating mayor a 8.5
console.log('\n--- Ejercicio 3: filter ---');
const peliculasDramaAltoRating = peliculas.filter(pelicula => 
    pelicula.genero === 'drama' && pelicula.rating > 8.5
);
console.log(peliculasDramaAltoRating);

// 4. Usando find: Encontrar película estrenada en 2014
console.log('\n--- Ejercicio 4: find ---');
const pelicula2014 = peliculas.find(pelicula => pelicula.año === 2014);
console.log(pelicula2014);

// 5. Usando reduce: Calcular la duración total de todas las películas
console.log('\n--- Ejercicio 5: reduce ---');
const duracionTotal = peliculas.reduce((total, pelicula) => {
    return total + pelicula.duracion;
}, 0);
console.log(`Duración total de todas las películas: ${duracionTotal} minutos (${(duracionTotal / 60).toFixed(2)} horas)`);

