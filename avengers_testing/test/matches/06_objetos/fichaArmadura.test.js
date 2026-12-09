const { generarFichaArmadura } =
    require('../../../src/matches/06_objetos/fichaArmadura');
describe('Prueba de generar ficha de armadura', () => {
    test('Contiene la propiedad modelo', () => {
        const resultado = generarFichaArmadura('Mark 50', 100);
        console.log(resultado);
        expect(resultado).toHaveProperty('modelo');
    });
});