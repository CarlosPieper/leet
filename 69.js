/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
    let left = 0;
    let right = x;
    while (true) {
        let mid = Math.floor((left + right) / 2)
        const midSquared = mid * mid;
        if (midSquared > x) {
            right = mid
        } else if ((mid + 1) * (mid + 1) > x) {
            return Math.floor(mid)
        } else {
            left = mid + 1
        }
    }
};

let x = 2147483648
console.log("o resultado é ", mySqrt(x))