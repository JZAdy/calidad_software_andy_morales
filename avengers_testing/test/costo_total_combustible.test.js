const {costoTotalCombustible} = require('../src/costo_total_combustible');

test('costoTotalCombustible', () => {
    const resultado = costoTotalCombustible(100, 10, 50);
    expect(resultado).toBe(51000);
});

test('Costo energia de mision normal', () => {
    const resultado = costoTotalCombustible(30, 70, 10);
    expect(resultado).toBe(23100);
});

test('Costo energia de mision de reconocimiento', () => {
    const resultado = costoTotalCombustible(80, 10, 30);
    expect(resultado).toBe(24800);
});