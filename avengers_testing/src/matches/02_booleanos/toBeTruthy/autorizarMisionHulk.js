function autorizarMisionHulk(
    energia, controlEmocional, lesionado
) {
    return energia > 60 &&
    controlEmocional > 50 &&
    !lesionado;
}

module.exports = {autorizarMisionHulk};