/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
    const map = new Map()
    for (let i = 0; i < nums.length; i++) {
        let diff = map.get(target - nums[i])
        if (diff !== undefined) {
            return [diff, i]
        }

        map.set(nums[i], i)
    }
    return [0, 0]
}

let nums = [2, 7, 11, 15], target = 9
console.log(twoSum(nums, target))