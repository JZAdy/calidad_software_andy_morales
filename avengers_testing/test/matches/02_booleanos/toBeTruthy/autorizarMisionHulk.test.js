const {autorizarMisionHulk} = 
    require('../../../src/matches/toBeTruthy/autorizarMisionHulk');
describe('Autorización de misión para Hulk', () => {

    test('Hulk puede ser autorizado para la misión', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMisionHulk(
            energia, controlEmocional, lesionado);
            expect(resultado).toBeTruthy();
    });
});