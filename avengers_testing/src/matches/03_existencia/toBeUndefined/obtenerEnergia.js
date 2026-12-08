function obtenerEnergia(
    heroes, nombre) {

    const heroe = heroes.find(elemento=>elemento.nombre === nombre)

    return heroe?.energia;
}

module.exports = {obtenerEnergia};