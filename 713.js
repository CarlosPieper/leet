/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */

/* tempo O(n²) memória O(1)
var numSubarrayProductLessThanK = function (nums, k) {
    if (k <= 1) {
        return 0
    }
    let count = 0

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] >= k) {
            continue
        }

        count++
        let sum = nums[i]
        for (let j = i - 1; j >= 0; j--) {
            sum *= nums[j]
            if (sum >= k) {
                break
            }
            count++
        }

    }

    return count
};
*/

var numSubarrayProductLessThanK = function (nums, k) {
    if (k <= 1) return 0;

    let totalCount = 0;
    let product = 1;

    for (let left = 0, right = 0; right < nums.length; right++) {
        product *= nums[right];
        while (product >= k) {
            product /= nums[left++];
        }
        totalCount += right - left + 1
    }

    return totalCount;
};

console.log(numSubarrayProductLessThanK([10, 5, 2, 6], 100))
console.log(numSubarrayProductLessThanK([1, 2, 3], 0))