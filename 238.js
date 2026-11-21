/**
 * @param {number[]} nums
 * @return {number[]}
 */

//O(n) time O(1) space
var productExceptSelf = function (nums) {
    let output = new Array(nums.length)
    output[0] = 1

    for (let i = 0; i < nums.length - 1; i++) {
        output[i + 1] = nums[i] * output[i]
    }
    let post = 1
    for (let i = nums.length - 1; i >= 0; i--) {
        output[i] *= post
        post *= nums[i]
    }

    return output
};

console.log(productExceptSelf([1, 2, 3, 4]))