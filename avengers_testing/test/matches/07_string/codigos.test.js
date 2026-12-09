const { generarCodigoMision } = require(
    '../../../src/matchers/07_string/codigos'
);
describe('Prueba Generar Codigo Mision', () => {

    test('El código comienza con SHIELD', () => {
        const resultado = generarCodigoMision('alta', 25);

        console.log(resultado);

        expect(resultado).toMatch(/^SHIELD/);
    });

});

describe('Transferencia de Energia', () => {

    test('Transfiere Energia correctamente', () => {
        const resultado = transferirEnergia(80, 40, 20);
        console.log(resultado);

        expect(resultado).toEqual({
            energiaOrigen: 60,
            energiaDestino: 60
        });
    });

    test('Rechaza una transferencia de cero unidades', () => {
        const resultado = transferirEnergia(80, 40, 20);
        console.log(resultado);

        expect(() => {
            transferirEnergia(20, 40, 30);
        }).toThrow('Energia insuficiente');
    });

    test('Impide superar la capacidad máxima', () => {
        const resultado = transferirEnergia(80, 90, 20);
        console.log(resultado);

        expect(() => {
            transferirEnergia(20, 40, 30);
        }).toThrow('Energia insuficiente');
    });

});