function autorizarCapitanAmerica(
    energia, escudo
) {
    return energia > 60 &&
    escudo>= 50;
}

module.exports = {autorizarCapitanAmerica};