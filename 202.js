/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function (n) {
    if (n == 1) return true
    const map = new Map()

    while (true) {
        let arr = n.toString()
        let currentTotal = 0
        for (num of arr) {
            currentTotal += (num * num)
        }
        if (map.get(currentTotal)) {
            return false
        }
        if (currentTotal == 1) {
            console.log(map, n, num)
            return true
        }
        map.set(n, currentTotal)
        n = currentTotal
    }
};

console.log(isHappy(3))