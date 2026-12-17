const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('node:child_process').execFileSync;
for (const [name, keys, expected] of [
    ['Сложение', ['1','2','3','2'], '2 + 3 = 5'],
    ['Вычитание', ['1','2','3','3'], '2 - 3 = -1'],
    ['Деление', ['1','9','3','4'], '9 / 3 = 3'],
    ['Степень', ['1','2','3','5'], '2 ^ 3 = 8'],
    ['Деление на ноль', ['1','1','0','4'], 'деление на ноль невозможно'],
    ['Ошибка ввода', ['1','abc'], 'Введите число'],
    ['Дроби', ['1','1,5','2','2'], '1.5 + 2 = 3.5'],
]) test(name, () => {
    const output = run(process.execPath, [require.resolve('./app')], {
        input: [...keys,'0',''].join('\n'), encoding: 'utf8', timeout: 5000
    });
    assert.ok(output.includes(expected), output);
});
