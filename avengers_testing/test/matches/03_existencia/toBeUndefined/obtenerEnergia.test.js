const {obtenerEnergia} =
    require('../../../../src/matches/03_existencia/toBeUndefined/obtenerEnergia');
describe('Prueba de obtener energía', () => {

    test('buscar y mostrarenergia undefined', () => {
        const heroes = [
            {nombre: 'Iron Man', modelo: 'Mark I', energia: 80},
            {nombre: 'Captain America', modelo: 'Mark II', energia: 90},
            {nombre: 'Thor', modelo: 'Mark III', energia: 100}
        ];
        const nombreHeroe = 'Hulk';
        const resultado = obtenerEnergia(
            heroes, nombreHeroe);
        expect(resultado).toBeUndefined();
    });

    test('buscar y mostrar energia definida', () => {
        const heroes = [
            {nombre: 'Iron Man', modelo: 'Mark I', energia: 80},
            {nombre: 'Captain America', modelo: 'Mark II', energia: 90},
            {nombre: 'Thor', modelo: 'Mark III', energia: 100}
        ];
        const nombreHeroe = 'Iron Man';
        const resultado = obtenerEnergia(
            heroes, nombreHeroe);
        expect(resultado).toBeDefined();
    })
}); 

