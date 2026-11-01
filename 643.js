/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function (nums, k) {
    let sum = 0;
    for (let i = 0; i < k; i++) {
        sum += nums[i];
    }

    if (nums.length == k) {
        return sum / k
    }

    let previousSum = sum;

    for (let i = 1; i < nums.length - (k - 1); i++) {
        const newSum = previousSum - nums[i - 1] + nums[i - 1 + k]
        previousSum = newSum
        if (newSum > sum) {
            sum = newSum
        }
    }

    return sum / k
};

let nums = [1, 12, -5, -6, 50, 3], k = 4
console.log(findMaxAverage(nums, k))