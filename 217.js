/**
 * @param {number[]} nums
 * @return {boolean}
 */
//mais memoria, menos tempo (O(n) para ambos)
var containsDuplicate1 = function (nums) {
    let map = new Map()
    for (let i = 0; i < nums.length; i++) {
        if (map.get(nums[i]) !== undefined) {
            return true
        }
        map.set(nums[i], i)
    }

    return false
};

//menos memória mais tempo (O(1) de memória, O(n log n para tempo))
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate2 = function (nums) {
    nums = nums.sort()
    for (let i = 1; i < nums.length; i++) {
        if(nums[i] == nums[i-1]){
            return true
        }
    }

    return false
};

console.log(containsDuplicate2([1, 2, 3, 1]))