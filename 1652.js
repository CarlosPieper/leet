

/**
 * @param {number[]} code
 * @param {number} k
 * @return {number[]}
 */
var decrypt = function (code, k) {
    const normalizeIndex = function (index) {
        if (index < 0) {
            return code.length + index
        }

        if (index >= code.length) {
            return index - code.length
        }

        return index
    }

    let result = [0];
    const currentIndex = 0;
    const direction = Math.sign(k);
    const absK = Math.abs(k)

    for (let i = 1; i <= absK; i++) {
        result[0] += code[normalizeIndex(currentIndex + i * direction)]
    }

    for (let i = 1; i < code.length; i++) {
        if (k > 0) {
            outgoingIndex = i;
            incomingIndex = i + absK;
        } else {
            outgoingIndex = i - absK - 1;
            incomingIndex = i - 1;
        }

        const firstPreviousValue = code[normalizeIndex(outgoingIndex)];
        const lastCurrentValue = code[normalizeIndex(incomingIndex)];
        result[i] = result[i - 1] - firstPreviousValue + lastCurrentValue
    }

    return result
};

console.log(decrypt([5, 7, 1, 4], 3))
console.log(decrypt([1, 2, 3, 4], 0))
console.log(decrypt([2, 4, 9, 3], -2))