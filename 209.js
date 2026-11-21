/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */

/*O(n) - minha
var minSubArrayLen = function (target, nums) {
    let min
    let sum = nums[0]
    for (let right = 0, left = 0; left < nums.length; left++) {
        while (right < nums.length - 1 && sum < target) {
            right++
            sum += nums[right]
        }
        if (sum < target) {
            continue
        }
        sum -= nums[left]
        min = Math.min(min ?? nums.length, (right - left + 1))
    }

    return min !== undefined ? min : 0
};
*/

//O(n) - melhor
var minSubArrayLen = function (target, nums) {
    let min = nums.length + 1
    let sum = 0
    for (let right = 0, left = 0; right < nums.length; right++) {
        sum += nums[right]
        while (sum >= target) {
            min = Math.min(min, right - left + 1)
            sum -= nums[left]
            left++
        }
    }

    return min === nums.length + 1 ? 0 : min
};

/*O(n log n) - exploratória
var minSubArrayLen = function (target, nums) {
    let prefix = new Array(nums.length + 1)
    prefix[0] = 0
    for (let i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i]
    }

    let min = nums.length + 1
    for (let i = 1; i < prefix.length; i++) {
        if (prefix[i] < target) {
            continue
        }
        let needed = prefix[i] - target
        let elem = findElem(0, i, needed)
        min = Math.min(min, i - elem)
    }

    function findElem(left, right, needed) {
        let result = -1

        while (left <= right) {
            let middle = Math.floor((left + right) / 2)

            if (prefix[middle] <= needed) {
                result = middle
                left = middle + 1
            } else {
                right = middle - 1
            }
        }

        return result
    }

    return min === nums.length + 1 ? 0 : min
}
*/

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]))
console.log(minSubArrayLen(4, [1, 4, 4]))
console.log(minSubArrayLen(11, [1, 1, 1, 1, 1, 1, 1, 1]))
console.log(minSubArrayLen(11, [1, 2, 3, 4, 5]))
console.log(minSubArrayLen(80, [10, 5, 13, 4, 8, 4, 5, 11, 14, 9, 16, 10, 20, 8]))