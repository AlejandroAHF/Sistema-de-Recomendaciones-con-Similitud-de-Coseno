// Función que calcula la similitud de coseno entre dos vectores ingresados por el usuario
function calcularSimilitud() {
    // Obtiene el valor del input con id 'vector1', lo separa por comas y lo convierte a números
    const v1 = document.getElementById("vector1").value.split(',').map(Number);
    // Obtiene el valor del input con id 'vector2', lo separa por comas y lo convierte a números
    const v2 = document.getElementById("vector2").value.split(',').map(Number);
    // Obtiene el elemento donde se mostrará el resultado
    const resultado = document.getElementById("resultado");

    // Verifica que ambos vectores tengan el mismo tamaño y que todos los elementos sean números
    if (v1.length !== v2.length || v1.some(isNaN) || v2.some(isNaN)) {
        // Muestra un mensaje de error si la validación falla
        resultado.innerHTML = "Ambos vectores deben tener el mismo tamaño y contener solo números.";
        return;
    }

    // Calcula el producto escalar de los dos vectores
    const productoEscalar = v1.reduce((acc, val, i) => acc + val * v2[i], 0);
    // Calcula la magnitud (norma) del primer vector
    const magnitud1 = Math.sqrt(v1.reduce((acc, val) => acc + val * val, 0));
    // Calcula la magnitud (norma) del segundo vector
    const magnitud2 = Math.sqrt(v2.reduce((acc, val) => acc + val * val, 0));
    // Calcula la similitud de coseno usando la fórmula
    const similitud = productoEscalar / (magnitud1 * magnitud2);

    // Convierte la similitud a porcentaje con dos decimales
    const porcentaje = (similitud * 100).toFixed(2);
    // Muestra el resultado en el elemento correspondiente
    resultado.innerHTML = `Similitud de coseno: <strong>${porcentaje}%</strong>`;
}