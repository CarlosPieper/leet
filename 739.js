/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function (temperatures) {
    const result = new Array(temperatures.length)
    const stack = []

    for (let i = 0; i < temperatures.length; i++) {
        while (stack.length && temperatures[i] > temperatures[stack.at(-1)]) {
            const j = stack.pop()
            result[j] = i - j
        }
        result[i] = 0
        stack.push(i)
    }

    return result
};

console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]))