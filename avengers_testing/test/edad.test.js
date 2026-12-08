const {calcularEdad} = require('../src/edad');

test('calcularEdad', () => {
    const resultado = calcularEdad(2002,2026);
    expect(resultado).toBe(24);
});
