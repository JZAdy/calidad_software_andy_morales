const {calcularEnergiaRestante} = require('../src/energia');

test('calcularEnergiaRestante', () => {
    const resultado = calcularEnergiaRestante(100,5,10);
    expect(resultado).toBe(50);
});

test('Calcular energia de mision normal', () => {
    const resultado = calcularEnergiaRestante(100,3,15);
    expect(resultado).toBe(55);
});

test('Calcular energia de mision de reconocimiento', () => {
    const resultado = calcularEnergiaRestante(80,2,10);
    expect(resultado).toBe(60);
});