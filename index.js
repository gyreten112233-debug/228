function parseNumber(value) {
    const n = Number(value.trim().replace(',', '.'));
    if (!value.trim() || !Number.isFinite(n)) throw new Error('Введите число');
    return n;
}
module.exports = parseNumber;
