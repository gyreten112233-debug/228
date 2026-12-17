const readline = require('node:readline');
const parseNumber = require('./index');
const operations = new Map([
    ['2', require('./feature-add')],
    ['3', require('./feature-subtract')],
    ['4', require('./feature-divide')],
    ['5', require('./feature-power')],
    ['6', require('./feature-multiply')],
]);

async function main() {
    const rl = readline.createInterface({input: process.stdin});
    const lines = rl[Symbol.asyncIterator]();
    async function ask(prompt) {
        console.log(prompt);
        return (await lines.next()).value;
    }
    let numbers;
    try {
        while (true) {
            const key = await ask('1 Ввод | 2 Сложение | 3 Вычитание | 4 Деление | 5 Степень | 6 Умножение | 0 Выход');
            if (key === undefined || key === '0') break;
            if (key === '1') {
                try {
                    const a = parseNumber((await ask('Первое число')) ?? '');
                    const b = parseNumber((await ask('Второе число')) ?? '');
                    numbers = [a, b];
                } catch (error) {
                    numbers = undefined;
                    console.log(error.message);
                }
            } else if (!operations.has(key)) console.log('Нет такого пункта');
            else if (!numbers) console.log('Сначала введите числа');
            else operations.get(key)(...numbers);
        }
    } finally { rl.close(); }
}
main();
