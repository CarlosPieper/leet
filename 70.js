/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
    let num1 = 1, num2 = 1

    for (let i = 0; i < n - 1; i++) {
        let temp = num1
        num1 = num1 + num2
        num2 = temp
    }

    return num1
};

let n = 45
console.log(climbStairs(n))