function power(base, exp) {
    const result = Math.pow(base, exp);
    console.log(`Результат возведения в степень: ${base} ^ ${exp} = ${result}`);
    return result;
}

module.exports = power;
