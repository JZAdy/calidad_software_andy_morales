const {obtenerHeroesDisponibles} =
    require('../../../src/matches/05_arreglos/equipo');
describe('Prueba de obtener heroes disponibles', () => {

    test('Prueba con heroes disponibles', () => {
        const heroes = [
            { nombre: 'Thor', energia: 150, ocupado: false },
            { nombre: 'Iron Man', energia: 100, ocupado: false },
            { nombre: 'Captain America', energia: 30, ocupado: true }
            
        ];
        const resultado = obtenerHeroesDisponibles(heroes);
        console.log(resultado);
        expect(resultado).toContain('Thor');
        
    });
});

describe('Prueba de obtener objeto heroes disponibles', () => {
    test('Prueba con heroes disponibles', () => {
        const heroes = [
            { nombre: 'Thor', energia: 150, ocupado: false },
            { nombre: 'Iron Man', energia: 100, ocupado: false },
            { nombre: 'Captain America', energia: 30, ocupado: true }
        ];
        const resultado = obtenerObjetoHeroesDisponibles(heroes);
        console.log(resultado);
        expect(resultado).toContain({ nombre: 'Thor', energia: 150, ocupado: false });
    }