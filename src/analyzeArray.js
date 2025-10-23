const analyzeArray = (array) => {
    if (!Array.isArray(array) || array.length === 0) {
        return { average: NaN, min: NaN, max: NaN, length: 0 };
    }

    const length = array.length;
    const sum = array.reduce((acc, current) => acc + current, 0);
    const min = Math.min(...array);
    const max = Math.max(...array);
    const average = sum / length;
    return { average, min, max, length };
};

module.exports = analyzeArray;