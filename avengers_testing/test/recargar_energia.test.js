const {recargarEnergia} = require('../src/recargar_energia');

test('recargarEnergia', () => {
    const resultado = recargarEnergia(100,10);
    expect(resultado).toBe(110);
});

test('Recargar energia de mision normal', () => {
    const resultado = recargarEnergia(30, 70);
    expect(resultado).toBe(100);
});

test('Recargar energia de mision de reconocimiento', () => {
    const resultado = recargarEnergia(80, 10);
    expect(resultado).toBe(90);
});