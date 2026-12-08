const {buscarArmadura} =
    require('../../../src/matches/03_existencia/toBeNull/buscarArmadura');
describe('Prueba de buscar armaduras', () => {

    test('Buscar armadura que devuelve null', () => {
        const armadurasAEvaluar = [
            {nombre: 'Armada I', modelo: 'Mark I', energia: 80},
            {nombre: 'Armada II', modelo: 'Mark II', energia: 90},
            {nombre: 'Armada III', modelo: 'Mark III', energia: 100}
        ];
        const modeloABuscar = 'Mark IV';
        const resultado = buscarArmadura(
            armadurasAEvaluar, modeloABuscar);
        expect(resultado).toBeNull();
    });
});