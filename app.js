// Lista de productos, cada uno con un nombre y un vector de características
const productos = [
    { nombre: 'Producto A', vector: [5, 1, 0, 4] },
    { nombre: 'Producto B', vector: [3, 3, 2, 0] },
    { nombre: 'Producto C', vector: [4, 0, 5, 3] },
    { nombre: 'Producto D', vector: [0, 2, 4, 4] },
    { nombre: 'Producto E', vector: [5, 4, 0, 1] } 
];

// Función que calcula la similitud de coseno entre dos vectores
function similitudCoseno(v1, v2) {
    // Calcula el producto escalar de los dos vectores
    const productoEscalar = v1.reduce((acc, val, i) => acc + val * v2[i], 0);
    // Calcula la magnitud (norma) del primer vector
    const magnitud1 = Math.sqrt(v1.reduce((acc, val) => acc + val * val, 0));
    // Calcula la magnitud (norma) del segundo vector
    const magnitud2 = Math.sqrt(v2.reduce((acc, val) => acc + val * val, 0));
    // Devuelve la similitud de coseno
    return productoEscalar / (magnitud1 * magnitud2);
}

// Función que genera recomendaciones de productos según las preferencias del usuario
function generarRecomendaciones() {
    // Obtiene las preferencias del usuario desde el input, separa por comas y convierte a números
    const preferencias = document.getElementById("usuario").value.split(',').map(Number);
    // Obtiene el div donde se mostrará el mensaje de resultado
    const resultadoDiv = document.getElementById("resultado");
    // Obtiene el div donde se mostrarán las recomendaciones
    const recomendacionesDiv = document.getElementById("recomendaciones");

    // Verifica si alguna preferencia no es un número
    if (preferencias.some(isNaN)) {
        // Muestra mensaje de error si hay valores no numéricos
        resultadoDiv.innerHTML = "⚠️ Ingresa solo números separados por comas.";
        recomendacionesDiv.innerHTML = "";
        return;
    }

    // Calcula la similitud de coseno entre las preferencias y cada producto
    const resultados = productos.map(prod => {
        return {
            nombre: prod.nombre, // Nombre del producto
            similitud: similitudCoseno(preferencias, prod.vector) // Similitud calculada
        };
    })
    // Ordena los productos de mayor a menor similitud
    .sort((a, b) => b.similitud - a.similitud);

    // Muestra mensaje de éxito
    resultadoDiv.innerHTML = "✅ Cálculo completado. Mostrando recomendaciones:";
    // Muestra la lista de recomendaciones con el porcentaje de similitud
    recomendacionesDiv.innerHTML = "<ul>" + resultados.map(r =>
        `<li>${r.nombre} - Similitud: ${(r.similitud * 100).toFixed(2)}%</li>`
    ).join("") + "</ul>";
}