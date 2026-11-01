/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function (nums, k) {

    const numsMap = new Map();

    for (let i = 0; i < nums.length; i++) {
        let valInMap = numsMap.get(nums[i])
        if (valInMap == undefined) {
            numsMap.set(nums[i], i);
            continue
        }

        if (i - valInMap <= k) {
            return true
        }
        else {
            numsMap.set(nums[i], i);
        }
    }

    return false
};

let nums = [1,2,3,1], k = 3
console.log(containsNearbyDuplicate(nums, k))