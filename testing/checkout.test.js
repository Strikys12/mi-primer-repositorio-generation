const sumar = require('./sumar');

test('Suma 2 + 3', () => {
    expect(sumar(2, 3)).toBe(5);
});