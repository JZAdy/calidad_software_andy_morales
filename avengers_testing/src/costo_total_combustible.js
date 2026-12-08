function costoTotalCombustible(cantidad, costo, impuesto){
    const subTotal = cantidad * costo;
    const costoTotal = subTotal + (subTotal * impuesto);
    return costoTotal;
}

module.exports = { costoTotalCombustible };