/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
    let j = numbers.length - 1
    for (let i = 0; i < numbers.length && i < j; i++) {
        let sum = numbers[i] + numbers[j]
        if (sum < target) {
            continue
        }
        while (sum > target) {
            j--
            sum = numbers[i] + numbers[j]
        }
        if (sum === target) {
            return [i + 1, j + 1]
        }
    }

    return [0, 0]
};

let nums = [2, 7, 11, 15], target = 9
console.log(twoSum(nums, target))