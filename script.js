// Referencia a la pantalla
const pantalla = document.getElementById('pantalla');
// Variable para guardar la expresión matemática
let expresion = '';

// Función para limpiar la pantalla completa (C)
function limpiar() {
    expresion = '';
    pantalla.value = '0';
}

// Función para borrar el último carácter (←)
function borrarUno() {
    expresion = expresion.slice(0, -1);
    if (expresion === '') {
        pantalla.value = '0';
    } else {
        actualizarPantalla();
    }
}

// Función para agregar números y operadores estándar
function agregar(valor) {
    if (expresion === '' && valor === '0') return; // Evitar ceros a la izquierda iniciales
    expresion += valor;
    actualizarPantalla();
}

// --- Funciones de Potencia (Requisito Examen) ---

// Elevar inmediatamente al cuadrado (x²)
function elevarCuadrado() {
    if (expresion === '') return;
    try {
        let resultado = eval(expresion);
        expresion = Math.pow(resultado, 2).toString();
        actualizarPantalla();
    } catch (error) {
        pantalla.value = 'Error';
        expresion = '';
    }
}

// Elevar inmediatamente al cubo (x³)
function elevarCubo() {
    if (expresion === '') return;
    try {
        let resultado = eval(expresion);
        expresion = Math.pow(resultado, 3).toString();
        actualizarPantalla();
    } catch (error) {
        pantalla.value = 'Error';
        expresion = '';
    }
}

// Función para agregar el operador de potencia custom (xⁿ)
// Nota: en código es '**', pero en pantalla mostraremos '^'
function agregarPotencia() {
    if (expresion === '') return;
    expresion += '**';
    actualizarPantalla();
}

// Función para calcular el resultado (=)
function calcular() {
    try {
        // eval() procesa la expresión matemática (incluyendo '**' para potencia)
        let resultado = eval(expresion);
        
        // Formatear el resultado para que no tenga decimales infinitos si es necesario
        if (resultado % 1 !== 0) {
            resultado = parseFloat(resultado.toFixed(6));
        }
        
        expresion = resultado.toString();
        actualizarPantalla();
    } catch (error) {
        pantalla.value = 'Error';
        expresion = '';
    }
}

// Función para actualizar la pantalla visualmente con símbolos legibles
function actualizarPantalla() {
    if (expresion === '') {
        pantalla.value = '0';
        return;
    }
    // Reemplazamos los operadores de código por símbolos de interfaz amigables
    let textoVisual = expresion
        .replace(/\*\*/g, '^') // xⁿ se ve como ^
        .replace(/\*/g, '×')  // * se ve como ×
        .replace(/\//g, '÷'); // / se ve como ÷
    pantalla.value = textoVisual;
}