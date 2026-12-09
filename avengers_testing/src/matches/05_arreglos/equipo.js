function obtenerHeroesDisponibles(heroes) {
    return heroes.filter(heroe=>
        heroe.energia >= 50 && !heroe.ocupado
        ).map(heroe=>heroe.nombre);
}

function obtenerObjetoHeroesDisponibles(heroes) {
    return heroes.filter(heroe=>
        heroe.energia >= 50 && !heroe.ocupado
        ).map(heroe=>({nombre: heroe.nombre, energia: heroe.energia}));
}

module.exports = {
    obtenerHeroesDisponibles,
    obtenerObjetoHeroesDisponibles
};
