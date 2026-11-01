/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
    const numsMap = new Map();

    for (let i = 0; i < nums.length; i++) {
        let diff = target - nums[i]
        let valInMap = numsMap.get(diff)
        if (valInMap !== undefined) {
            return [valInMap, i]
        }

        numsMap.set(nums[i], i)
    }

    return [0, 0]
};

let nums = [2,7,11,15], target = 9
console.log(twoSum(nums, target))