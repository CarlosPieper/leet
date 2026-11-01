/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function (nums) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        let valInMap = map.get(nums[i])
        if (valInMap === undefined) {
            map.set(nums[i], 1)
            continue;
        }
        map.set(nums[i], valInMap + 1)
    }

    let sum = 0;
    for (const key of map.keys()) {
        const currentKeyValue = map.get(key)
        const nextKeyValue = map.get(key + 1)
        if (nextKeyValue == undefined) {
            continue
        }
        const currentSum = currentKeyValue + nextKeyValue
        if (currentSum > sum) {
            sum = currentSum
        }
    }

    return sum
};

let nums = [1, 3, 2, 2, 5, 2, 3, 7]
console.log(findLHS(nums))