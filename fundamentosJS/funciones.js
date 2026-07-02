/* console.log() es para humanos.Es como un espía o una ventana que te permite ver qué está pasando dentro del código mientras se ejecuta.Solo dibuja un texto en la pantalla de desarrollo, pero el programa no puede hacer nada con ese valor.

return es para el código.Es la forma en que una función entrega un resultado final a otra parte del programa para que este pueda seguir trabajando con él(guardarlo en una variable, sumarlo, pasarlo a otra función, etc.). */


function calcularDescuento(precio) {
    /* console.log(precio - (precio * 0.20)) */
    return precio - (precio * 0.20)
}

function armarEtiqueta(nombre, precio) {
    const valor = calcularDescuento(precio)

    return nombre + " cuesta " + valor;

}

console.log(armarEtiqueta("Camiseta", 50000))

