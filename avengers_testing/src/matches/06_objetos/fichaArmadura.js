function generarFichaArmadura(modelo, energia) {
    return {
        modelo: modelo,
        energia: energia,
        sistemas: {
            vuelo: energia >= 30,
            defensa: energia >= 20,
            ataque: energia >= 40
        }
    };
}

module.exports = {
    generarFichaArmadura
};